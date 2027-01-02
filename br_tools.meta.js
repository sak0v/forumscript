// ==UserScript==
// @name         BR Admin Tools
// @namespace    br-admin-tools
// @version      1.6.0
// @description  Быстрая выдача должностей в АЦ, заявки лидеров, сохранённые ответы, префиксы тем, таблица отчётов лидеров и свои ссылки на forum.blackrussia.online
// @author       sak0v
// @match        https://forum.blackrussia.online/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        unsafeWindow
// @grant        GM_xmlhttpRequest
// @connect      api.vk.com
// @connect      sak0v.github.io
// @updateURL    https://sak0v.github.io/forumscript/br_tools.meta.js
// @downloadURL  https://sak0v.github.io/forumscript/br_tools.user.js
// @changelog    Скрипт сам сообщает о новых версиях
// @changelog    Исправлены «Итоги заявок» и настройки: пропадала часть содержимого
// @changelog    Заявки распознаются, даже если форум превратил «:P» в смайлик
// @run-at       document-end
// @license      MIT
// ==/UserScript==
