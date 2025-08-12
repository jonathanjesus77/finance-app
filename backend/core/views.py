from rest_framework import generics, permissions, filters
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from django.db.models.functions import TruncMonth
from django.db.models import Sum, Case, When, F
from .models import Transaction
from .serializers import RegisterSerializer, TransactionSerializer

class Public(permissions.AllowAny): pass

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [Public]

class TransactionListCreate(generics.ListCreateAPIView):
    serializer_class = TransactionSerializer
    permission_classes = [permissions.IsAuthenticated]
    filter_backends = [filters.OrderingFilter, filters.SearchFilter]
    search_fields = ['description','category','type']
    ordering = ['-date','-id']
    def get_queryset(self):
        qs = Transaction.objects.filter(user=self.request.user)
        type_ = self.request.query_params.get('type')
        cat = self.request.query_params.get('category')
        start = self.request.query_params.get('start')
        end = self.request.query_params.get('end')
        if type_: qs = qs.filter(type=type_)
        if cat: qs = qs.filter(category=cat)
        if start and end: qs = qs.filter(date__range=[start,end])
        return qs
    def perform_create(self, serializer): serializer.save(user=self.request.user)

class TransactionDetail(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = TransactionSerializer
    permission_classes = [permissions.IsAuthenticated]
    def get_queryset(self): return Transaction.objects.filter(user=self.request.user)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def summary(request):
    qs = Transaction.objects.filter(user=request.user)
    income = qs.filter(type='income').aggregate(total=Sum('amount'))['total'] or 0
    expense = qs.filter(type='expense').aggregate(total=Sum('amount'))['total'] or 0
    balance = (income or 0) - (expense or 0)
    cats = qs.filter(type='expense').values('category').annotate(total=Sum('amount')).order_by('-total')
    by_cat = {c['category']: float(c['total'] or 0) for c in cats}
    monthly = (qs.annotate(m=TruncMonth('date')).values('m').annotate(
        inc=Sum(Case(When(type='income', then=F('amount')))),
        exp=Sum(Case(When(type='expense', then=F('amount')))),
    ).order_by('m'))
    return Response({
        'income': float(income or 0),
        'expense': float(expense or 0),
        'balance': float(balance or 0),
        'by_category': by_cat,
        'monthly': [{'month': str(r['m'])[:7], 'income': float(r['inc'] or 0), 'expense': float(r['exp'] or 0)} for r in monthly]
    })