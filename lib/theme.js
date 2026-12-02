
'use strict';

const Theme = module.exports;

Theme.defineWidgetAreas = async function (areas) {
	areas = areas.concat([
		{
			name: 'MOTD',
			template: 'home.tpl',
			location: 'motd',
		},
		{
			name: 'Homepage Footer',
			template: 'home.tpl',
			location: 'footer',
		},
	]);
	return areas;
};
