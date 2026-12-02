(function () {
    var STATUS_LABELS = { 'new': 'New', 'in-review': 'In review', 'ready': 'Ready for credit', 'returned': 'Returned' };
    var state = { applications: [], filter: 'all', selectedId: null };

    function byId(id) { return document.getElementById(id); }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) { node.className = className; }
        if (text !== undefined && text !== null) { node.textContent = String(text); }
        return node;
    }

    function money(amount) {
        var value = Number(amount);
        return isFinite(value) ? 'J$' + value.toLocaleString('en-JM', { maximumFractionDigits: 0 }) : '—';
    }

    function when(iso) {
        var date = new Date(iso);
        return isNaN(date.getTime()) ? '' : date.toLocaleString('en-JM', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
    }

    function unwrap(answer) {
        if (answer && answer.success !== undefined) { return answer; }
        if (answer && answer.result && answer.result.success !== undefined) { return answer.result; }
        return { success: false, error: 'No answer from the server.' };
    }

    function call(payload) {
        if (window.DBJIntakeHost && typeof window.DBJIntakeHost.call === 'function') {
            return Promise.resolve(window.DBJIntakeHost.call(payload)).then(unwrap);
        }
        return fetch('/api/intake', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        }).then(function (response) { return response.json(); }).then(unwrap);
    }

    function pill(kind, text) { return el('span', 'dbjr-pill dbjr-pill-' + kind, text); }

    function renderStats() {
        var stats = byId('dbjr-stats');
        if (!stats) { return; }
        stats.textContent = '';
        var counts = { 'new': 0, 'in-review': 0, 'ready': 0, 'returned': 0 };
        state.applications.forEach(function (item) {
            if (counts[item.status] !== undefined) { counts[item.status] += 1; }
        });
        [['new', 'New'], ['in-review', 'In review'], ['ready', 'Ready'], ['returned', 'Returned']].forEach(function (pair) {
            var box = el('div', 'dbjr-stat');
            box.appendChild(el('dt', '', pair[1]));
            box.appendChild(el('dd', '', counts[pair[0]]));
            stats.appendChild(box);
        });
        var badge = byId('dbji-menu-count');
        if (badge) {
            var waiting = counts['new'] + counts['in-review'];
            badge.textContent = String(waiting);
            badge.hidden = waiting === 0;
            badge.setAttribute('title', waiting + ' waiting for a decision');
        }
    }

    function visibleApplications() {
        return state.applications.filter(function (item) { return state.filter === 'all' || item.status === state.filter; });
    }

    function renderList() {
        var list = byId('dbjr-list');
        if (!list) { return; }
        list.textContent = '';
        var rows = visibleApplications();
        if (!rows.length) {
            list.appendChild(el('li', 'dbjr-none', 'No applications here.'));
            return;
        }
        rows.forEach(function (item) {
            var record = item.record;
            var row = el('li');
            var button = el('button', 'dbjr-item' + (item.id === state.selectedId ? ' is-selected' : ''));
            button.type = 'button';
            button.setAttribute('aria-current', item.id === state.selectedId ? 'true' : 'false');
            var top = el('div', 'dbjr-item-top');
            top.appendChild(el('span', 'dbjr-item-name', record.business));
            top.appendChild(el('span', 'dbjr-item-amount', money(record.amount)));
            button.appendChild(top);
            button.appendChild(el('p', 'dbjr-item-meta', record.applicant + ' · ' + record.parish + ' · ' + record.programmeTitle));
            var pills = el('div', 'dbjr-pills');
            pills.appendChild(pill(item.status, STATUS_LABELS[item.status] || item.status));
            var needed = (record.needed || []).length;
            pills.appendChild(needed ? pill('missing', needed + ' still needed') : pill('complete', 'All papers in'));
            if ((record.disagreements || []).length) { pills.appendChild(pill('differs', 'Papers differ')); }
            button.appendChild(pills);
            button.addEventListener('click', function () {
                state.selectedId = item.id;
                renderList();
                renderDetail();
            });
            row.appendChild(button);
            list.appendChild(row);
        });
    }

    function fact(list, label, value) {
        var pair = el('div', 'dbjr-fact');
        pair.appendChild(el('dt', '', label));
        pair.appendChild(el('dd', '', value));
        list.appendChild(pair);
    }

    function renderDetail() {
        var host = byId('dbjr-detail');
        if (!host) { return; }
        host.textContent = '';
        var item = state.applications.filter(function (entry) { return entry.id === state.selectedId; })[0];
        if (!item) {
            host.appendChild(el('p', 'dbjr-empty', 'Choose an application to review it.'));
            return;
        }
        var record = item.record;
        var head = el('div', 'dbjr-detail-head');
        var titles = el('div');
        titles.appendChild(el('h3', '', record.business));
        titles.appendChild(el('p', 'dbjr-detail-sub', record.applicant + ' · ' + record.parish));
        head.appendChild(titles);
        head.appendChild(pill(item.status, STATUS_LABELS[item.status] || item.status));
        host.appendChild(head);

        var facts = el('dl', 'dbjr-facts');
        fact(facts, 'Programme', record.programmeTitle);
        fact(facts, 'Amount', money(record.amount));
        fact(facts, 'Sent by', record.partner);
        fact(facts, 'Submitted', when(record.submittedAt));
        fact(facts, 'Papers read', record.papersRead);
        fact(facts, 'Still needed', (record.needed || []).length);
        host.appendChild(facts);

        host.appendChild(el('p', 'dbjr-section-title', 'Flags'));
        var flags = el('ul', 'dbjr-flags');
        (record.disagreements || []).forEach(function (entry) {
            flags.appendChild(el('li', 'dbjr-flag dbjr-flag-differs', entry.field + ' differs: ' + (entry.values || []).join(' · ')));
        });
        (record.needed || []).forEach(function (paper) {
            flags.appendChild(el('li', 'dbjr-flag dbjr-flag-missing', 'Still needed: ' + paper));
        });
        if (!flags.children.length) { flags.appendChild(el('li', 'dbjr-flag dbjr-flag-ok', 'Every paper agrees and nothing is missing.')); }
        host.appendChild(flags);

        host.appendChild(el('p', 'dbjr-section-title', 'What the papers say'));
        var table = el('table', 'dbjr-fields');
        var body = el('tbody');
        (record.fields || []).forEach(function (field) {
            var tableRow = el('tr');
            tableRow.appendChild(el('th', '', field.label));
            var cell = el('td');
            cell.appendChild(el('div', '', field.value));
            cell.appendChild(el('span', 'dbjr-source', 'From ' + field.source));
            tableRow.appendChild(cell);
            body.appendChild(tableRow);
        });
        table.appendChild(body);
        host.appendChild(table);

        var decision = el('div', 'dbjr-decision');
        decision.appendChild(el('p', 'dbjr-section-title', 'Your decision'));
        var note = el('textarea', 'dbjr-note');
        note.setAttribute('aria-label', 'Note for the partner institution');
        note.placeholder = 'Note for the partner institution (optional)';
        note.value = item.note || '';
        decision.appendChild(note);
        var actions = el('div', 'dbjr-actions');
        var saved = el('p', 'dbjr-saved');
        saved.setAttribute('role', 'status');
        [['ready', 'Ready for credit review', 'dbjr-decide dbjr-decide-ready'], ['returned', 'Return: papers needed', 'dbjr-decide dbjr-decide-returned'], ['in-review', 'Mark in review', 'dbjr-decide']].forEach(function (choice) {
            var button = el('button', choice[2], choice[1]);
            button.type = 'button';
            button.addEventListener('click', function () { decide(item, choice[0], note.value, actions, saved); });
            actions.appendChild(button);
        });
        decision.appendChild(actions);
        decision.appendChild(saved);
        if (item.reviewedAt) {
            decision.appendChild(el('p', 'dbjr-last', 'Last decision: ' + (STATUS_LABELS[item.status] || item.status) + ', ' + when(item.reviewedAt) + (item.note ? '. Note: ' + item.note : '')));
        }
        host.appendChild(decision);
    }

    function setButtons(actions, disabled) {
        Array.prototype.forEach.call(actions.querySelectorAll('button'), function (button) { button.disabled = disabled; });
    }

    function decide(item, status, note, actions, saved) {
        setButtons(actions, true);
        saved.textContent = 'Saving…';
        call({ action: 'review', id: item.id, status: status, note: note }).then(function (answer) {
            if (answer.success !== true) { throw new Error(answer.error || 'The decision was not saved.'); }
            item.status = answer.data.status;
            item.note = answer.data.note;
            item.reviewedAt = answer.data.reviewedAt;
            renderStats();
            renderList();
            renderDetail();
            var detail = byId('dbjr-detail');
            var message = detail ? detail.querySelector('.dbjr-saved') : null;
            if (message) { message.textContent = 'Saved: ' + (STATUS_LABELS[item.status] || item.status) + '.'; }
        }).catch(function (error) {
            setButtons(actions, false);
            saved.textContent = error && error.message ? error.message : 'The decision was not saved.';
        });
    }

    function bindFilters() {
        var group = byId('dbjr-filters');
        if (!group) { return; }
        Array.prototype.forEach.call(group.querySelectorAll('.dbjr-filter'), function (button) {
            button.addEventListener('click', function () {
                state.filter = button.getAttribute('data-filter') || 'all';
                Array.prototype.forEach.call(group.querySelectorAll('.dbjr-filter'), function (other) {
                    var on = other === button;
                    other.classList.toggle('is-on', on);
                    other.setAttribute('aria-pressed', on ? 'true' : 'false');
                });
                renderList();
            });
        });
    }

    function load() {
        var list = byId('dbjr-list');
        if (!list) { return; }
        call({ action: 'applications' }).then(function (answer) {
            if (answer.success !== true) { throw new Error(answer.error || 'Applications could not be loaded.'); }
            state.applications = answer.data.applications || [];
            if (!state.selectedId && state.applications.length) { state.selectedId = state.applications[0].id; }
            renderStats();
            renderList();
            renderDetail();
        }).catch(function (error) {
            list.textContent = '';
            list.appendChild(el('li', 'dbjr-none', error && error.message ? error.message : 'Applications could not be loaded.'));
        });
    }

    bindFilters();
    load();
})();
