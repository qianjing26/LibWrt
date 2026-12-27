'use strict';
'require view';
'require uci';
'require ui';

var PORTS = ['10ge1', '10ge2'];
var SPEED_OPTIONS = [
	['',  'Auto / default (10gbase_r)'],
	['10', 'Force 10GbE'],
	['1', 'Force 1GbE'],
	['2', 'Force 2.5GbE']
];

return view.extend({
	load: function() {
		return uci.load('network');
	},

	sidOf: function(name) {
		var secs = uci.sections('network', 'device') || [];
		var i;
		for (i = 0; i < secs.length; i++) {
			if (secs[i].name === name)
				return secs[i]['.name'] || secs[i].name;
		}
		return null;
	},

	render: function() {
		var self = this;
		this.sels = {};
		var rows = [];

		PORTS.forEach(function(name) {
			var sid = self.sidOf(name);
			var cur = sid ? (uci.get('network', sid, 'sfp_speed') || '') : '';
			var sel = E('select', { 'class': 'sp-sel' },
				SPEED_OPTIONS.map(function(o) {
					return E('option', { value: o[0] }, o[1]);
				}));
			sel.value = cur;
			self.sels[name] = sel;
			rows.push(E('tr', {}, [
				E('td', {}, name),
				E('td', {}, [ sel ]),
				E('td', { 'class': 'sp-sid' }, sid || '(device section missing)')
			]));
		});

		return E('div', { 'class': 'sp-wrap' }, [
			E('h2', {}, 'SFP 端口速度设置'),
			E('p', { 'class': 'sp-desc' },
				'写入 network.@device 的 sfp_speed 选项；保存后 network 重载触发 sfp_link_speed '
				+ '重设 SerDes（10ge1=SSDK port5，10ge2=SSDK port6）。'
				+ '相当于原固件设备页里的"SFP 链路速度设置"。'),
			E('table', { 'class': 'sp-table' }, [
				E('thead', {}, [ E('tr', {}, [
					E('th', {}, '端口'), E('th', {}, '速度'), E('th', {}, 'uci section')
				]) ]),
				E('tbody', {}, rows)
			]),
			E('div', { 'class': 'sp-btn' }, [
				E('button', { 'class': 'cbi-button cbi-button-save',
					'click': function(ev) { return self.save(ev); } }, '保存并应用')
			])
		]);
	},

	save: function() {
		var self = this;
		PORTS.forEach(function(name) {
			var sid = self.sidOf(name);
			if (!sid)
				return;
			uci.set('network', sid, 'sfp_speed', self.sels[name].value);
		});
		return uci.save('network').then(function() {
			ui.showNotification(_('SFP 速度已保存，network 重载时生效'), 'notice', 4);
		});
	}
});