'use strict';


const nconf = require('nconf');
const meta = require('./meta');

const relative_path = nconf.get('relative_path');

const coverPhoto = module.exports;

coverPhoto.getDefaultGroupCover = function (groupName) {
	return getCover('groups', groupName);
};

coverPhoto.getDefaultProfileCover = function (uid) {
	return getCover('profile', parseInt(uid, 10));
};

function getCover(type, id) {
	console.log('HERE WE GO');
	const defaultCover = `${relative_path}/assets/images/cover-default.png`;
	const configKey = `${type}:defaultCovers`;
	const covers = (meta.config[configKey] || '')
		.toString()
		.trim()
		.split(/[\s,]+/g)
		.filter(Boolean);

	if (!covers.length) return defaultCover;

	const index = typeof id === 'string' ? (id.charCodeAt(0) + id.charCodeAt(1)) % covers.length : id % covers.length;

	const cover = covers[index] || '';
	if (!cover) return defaultCover;

	return cover.startsWith('http') ? cover : relative_path + cover;
}

