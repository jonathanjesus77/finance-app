(async function loadSummary() {
  try {
    const { data } = await api.get('/summary/');
    document.getElementById('income').innerText = 'R$ ' + (data.income || 0).toFixed(2);
    document.getElementById('expense').innerText = 'R$ ' + (data.expense || 0).toFixed(2);
    document.getElementById('balance').innerText = 'R$ ' + (data.balance || 0).toFixed(2);

    const pieEl = document.getElementById('pie');
    if (pieEl) {
      const pie = echarts.init(pieEl);
      const series = Object.entries(data.by_category || {}).map(([name, value]) => ({ name, value }));
      pie.setOption({ tooltip:{}, legend:{}, series:[{ type:'pie', radius:'65%', data: series }] });
    }

    const lineEl = document.getElementById('line');
    if (lineEl) {
      const line = echarts.init(lineEl);
      const months = (data.monthly || []).map(r => r.month);
      const inc = (data.monthly || []).map(r => r.income);
      const exp = (data.monthly || []).map(r => r.expense);
      line.setOption({
        tooltip:{ trigger:'axis' },
        xAxis:{ type:'category', data: months },
        yAxis:{ type:'value' },
        series:[ { type:'line', data: inc, name:'Receitas' }, { type:'line', data: exp, name:'Despesas' } ]
      });
    }
  } catch (e) {
    if (e?.response?.status === 403 || e?.response?.status === 401) {
      window.location.href = '/accounts/login/?next=/finance/home/';
    }
    console.error(e);
  }
})();