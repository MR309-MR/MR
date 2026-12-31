// Business and admin dashboards. Every number comes from the database; nothing is sample data.
export function dashboards(ctx) {
  return {
    async business() {
      const { t, lang, h, api, rpc, form, field, route, icon, session, toast } = ctx();
      const [members, cats] = await Promise.all([api(`organization_members?user_id=eq.${encodeURIComponent(session.user.id)}&select=organizations(*)`), api('object_categories?select=*')]);
      const orgs = members.map(m => m.organizations).filter(Boolean);
      const register = h('div', { class: 'card' }, h('h2', {}, t.company), form(async v => { await rpc('create_organization', { p_name: v.name, p_type: v.type }); toast(t.sent); route(); }, t.register,
        field(t.companyName, { name: 'name', required: true, minlength: 2, maxlength: 120 }), h('label', {}, t.companyType, h('select', { name: 'type' }, Object.entries(t.types).map(([k, v]) => h('option', { value: k }, v))))));
      const out = [h('h1', {}, t.business)];
      if (!orgs.length) return [...out, register];
      for (const g of orgs) {
        out.push(h('div', { class: 'section' }, h('h2', { dir: 'auto' }, g.name), h('span', { class: 'badge ' + (g.status === 'verified' ? 'ok' : g.status === 'pending' ? '' : 'bad') }, t.os[g.status])));
        if (g.status !== 'verified') continue;
        if (g.type === 'service_center') { out.push(h('p', { class: 'card muted' }, t.centerSoon)); continue; }
        const list = await rpc('org_objects', { p_org: g.id });
        const delivered = list.filter(o => o.delivered).length;
        out.push(h('div', { class: 'kpis' }, [['objects', list.length, t.issued], ['users', delivered, t.delivered], ['business', list.length - delivered, t.inStock]].map(([i, n, l]) => h('div', { class: 'card kpi' }, icon(i), h('strong', {}, String(n)), h('span', { class: 'muted' }, l)))),
          h('details', { class: 'card' }, h('summary', {}, t.issue), form(async v => { const id = await rpc('issue_object', { p_org: g.id, p_name: v.name, p_category: v.category, p_model: v.model || null, p_serial: v.serial || null }); location.hash = '#/object/' + id; }, t.issue,
            field(t.name, { name: 'name', required: true, maxlength: 120 }), h('label', {}, t.category, h('select', { name: 'category' }, cats.map(c => h('option', { value: c.key }, c['name_' + lang])))),
            field(t.model, { name: 'model', maxlength: 120 }), field(t.serial, { name: 'serial', minlength: 3, maxlength: 100, dir: 'ltr' }))),
          h('p', { class: 'muted' }, t.deliverHint),
          list.length ? h('div', { class: 'card tablewrap' }, h('table', {}, h('thead', {}, h('tr', {}, [t.name, 'OBJECT ID', t.registered, t.statusCol].map(x => h('th', { scope: 'col' }, x)))),
            h('tbody', {}, list.map(o => h('tr', {}, h('td', { dir: 'auto' }, o.delivered ? o.name : h('a', { href: '#/object/' + o.id }, o.name)), h('td', { class: 'mono' }, o.public_id), h('td', {}, o.created_at.slice(0, 10)), h('td', {}, h('span', { class: 'badge ' + (o.delivered ? 'ok' : 'info') }, o.delivered ? t.delivered : t.inStock))))))) : h('p', { class: 'empty' }, t.nothing));
      }
      return [...out, h('details', { class: 'card' }, h('summary', {}, t.company), register)];
    },

    async admin(tab) {
      const { t, h, api, rpc, form, field, action, route, icon, ticketCard, session, toast } = ctx();
      const perms = await rpc('my_permissions', {});
      const can = p => perms.includes(p);
      if (!perms.length) return [h('p', { class: 'empty' }, t.notfound)];
      const tabs = [['overview', t.overview, 'chart', can('user.manage') || can('org.review')], ['verification', t.verification, 'shield', can('verification.review')], ['reports', t.reports, 'note', can('passport.review')], ['tickets', t.tickets, 'support', can('support.handle')], ['users', t.users, 'users', can('user.manage')]].filter(x => x[3]);
      if (!tabs.length) return [h('p', { class: 'empty' }, t.notfound)];
      const current = tabs.find(x => x[0] === tab) || tabs[0];
      const none = () => h('p', { class: 'card empty' }, t.nothing);
      let body;
      if (current[0] === 'overview') {
        const s = await rpc('admin_stats', {});
        body = h('div', { class: 'kpis' }, [['users', s.users, t.sUsers], ['objects', s.objects, t.sObjects], ['shield', s.active, t.sActive], ['business', s.companies, t.sCompanies], ['tools', s.centers, t.sCenters], ['shield', s.pending, t.sPending], ['note', s.reports, t.sReports], ['chart', s.today, t.sToday]].map(([i, n, l]) => h('div', { class: 'card kpi' }, icon(i), h('strong', {}, String(n)), h('span', { class: 'muted' }, l))));
      } else if (current[0] === 'verification') {
        const list = await api('verification_requests?status=eq.pending&organization_id=not.is.null&select=id,created_at,organizations(name,type)&order=created_at.asc');
        body = list.length ? list.map(v => h('div', { class: 'card' }, h('strong', { dir: 'auto' }, v.organizations?.name), h('span', { class: 'muted' }, `${t.types[v.organizations?.type]} · ${v.created_at.slice(0, 10)}`), (() => {
          const reason = h('input', { minlength: 5, maxlength: 300, 'aria-label': t.reason, placeholder: t.reason });
          const decide = ok => async () => { if (reason.value.trim().length < 5) throw new Error(t.reason); await rpc('decide_verification', { p_request: v.id, p_approve: ok, p_reason: reason.value.trim() }); route(); };
          return [reason, h('div', { class: 'row' }, action(t.approve, decide(true), { ghost: false, ask: true }), action(t.rejectOrg, decide(false), { ask: true }))];
        })())) : none();
      } else if (current[0] === 'reports') {
        const reports = await api('reports?status=eq.open&select=*,objects(name,public_id)&order=created_at.asc');
        const act = (id, dismiss, suspend) => async () => { await rpc('resolve_report', { p_report: id, p_dismiss: dismiss, p_suspend: suspend }); route(); };
        body = reports.length ? reports.map(r => h('div', { class: 'card' }, h('strong', { dir: 'auto' }, r.objects?.name || t.unknown), h('div', { class: 'muted mono' }, r.objects?.public_id || ''), h('p', { dir: 'auto' }, r.reason),
          h('div', { class: 'row' }, action(t.resolve, act(r.id, false, false), { ask: true }), action(t.suspendItem, act(r.id, false, true), { ask: true }), action(t.dismiss, act(r.id, true, false), { ask: true })))) : none();
      } else if (current[0] === 'tickets') {
        const tickets = await api('support_tickets?status=neq.closed&select=*,ticket_messages(*)&order=updated_at.asc&limit=50');
        body = tickets.length ? tickets.map(x => ticketCard(x, true)) : none();
      } else {
        const list = h('div', {});
        const load = async (q = '') => {
          const users = await rpc('admin_users', { p_search: q });
          list.replaceChildren(...users.map(u => {
            const self = u.id === session.user.id, staff = u.roles.length > 0;
            return h('div', { class: 'card' }, h('div', { class: 'mono' }, u.email), h('div', { class: 'muted' }, u.roles.map(r => t.rl[r] || r).join(' · ')), h('div', { class: 'row' },
              self || staff ? null : action(u.suspended ? t.unsuspend : t.suspend, async () => { await rpc('set_suspended', { p_user: u.id, p_suspended: !u.suspended }); await load(q); toast(t.sent); }, { ask: true }),
              self || !can('role.manage') ? null : ['moderator', 'customer_support'].map(r => { const on = u.roles.includes(r); return action((on ? '− ' : '+ ') + t.rl[r], async () => { await rpc('set_staff_role', { p_user: u.id, p_role: r, p_on: !on }); await load(q); }, { ask: true }); })));
          }));
        };
        await load();
        body = [form(v => load(v.q), t.search, field(t.email, { name: 'q', dir: 'ltr' })), list];
      }
      return [h('div', { class: 'dash' }, h('aside', { class: 'side', 'aria-label': t.admin }, tabs.map(([k, label, i]) => h('a', { href: '#/admin/' + k, 'aria-current': k === current[0] && 'page' }, icon(i), label))),
        h('section', {}, h('h1', {}, current[1]), body))];
    },
  };
}
