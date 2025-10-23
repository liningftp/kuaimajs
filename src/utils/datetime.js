/*
 * kuaimajs
 * @Copyright (c) 2024-2025 liningftp@qq.com
 * @Author: liningftp@qq.com
 * @Date: 2024-12-12 12:00:00
 * @Last Modified by: liningftp@qq.com 
 * @Last Modified time: 2025-07-01 10:36:11 
 */

let monthList = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];

// @targetTimezone - 9
// @systemTimezone - 0
// @return - 'May 28, 2019'
export function getNewsDate(targetTimezone, systemTimezone) {

	let t = Date.now() + (targetTimezone - systemTimezone) * 3600 * 1000;

	let d = new Date(t);

	let month = monthList[d.getMonth() - 0];

	let day = d.getDate();

	let year = d.getFullYear();

	return month + ' ' + day + ', ' + year;
};

// @ymd - '2019-06-10'
export function getArtDate(ymd) {

	let arr = ymd.trim().split('-');

	let year = arr[0];
	let month = monthList[arr[1] - 1];
	let day = arr[2];

	return month + ' ' + day + ', ' + year;
};
