// src/api/jkt48Api.js

/**
 * Konfigurasi API JKT48 Connect v2 Teruji
 * apikey: sJbpVqLinYlp
 * priority_token: wCtt4jUkkIrN (Token terbaru Anda)
 */
const BASE_URL = 'https://v2.jkt48connect.com/api/jkt48';
const JKT48_API_KEY = 'sJbpVqLinYlp'; 
const PRIORITY_TOKEN = 'wCtt4jUkkIrN'; 

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorBody = await response.text();
    console.error(`API Error ${response.status}: ${errorBody}`);
    return [];
  }
  const data = await response.json();
  
  // Jika respon adalah array langsung
  if (Array.isArray(data)) return data;
  
  // Jika respon dibungkus dalam objek success: true
  if (data.news && Array.isArray(data.news)) return data.news;
  if (data.theater && Array.isArray(data.theater)) return data.theater;
  if (data.live && Array.isArray(data.live)) return data.live;
  if (data.data && Array.isArray(data.data)) return data.data;
  
  return [];
};

export const fetchNews = async () => {
  try {
    const url = `${BASE_URL}/news?apikey=${JKT48_API_KEY}&priority_token=${PRIORITY_TOKEN}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Accept': 'application/json' }
    });
    return await handleResponse(res);
  } catch (error) {
    console.error("fetchNews fetch error:", error.message);
    return [];
  }
};

export const fetchTheater = async () => {
  try {
    const url = `${BASE_URL}/theater?apikey=${JKT48_API_KEY}&priority_token=${PRIORITY_TOKEN}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Accept': 'application/json' }
    });
    return await handleResponse(res);
  } catch (error) {
    console.error("fetchTheater fetch error:", error.message);
    return [];
  }
};

export const fetchLive = async () => {
  try {
    const url = `${BASE_URL}/live?apikey=${JKT48_API_KEY}&priority_token=${PRIORITY_TOKEN}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Accept': 'application/json' }
    });
    return await handleResponse(res);
  } catch (error) {
    console.error("fetchLive fetch error:", error.message);
    return [];
  }
};

export const fetchBirthday = async () => {
  try {
    const url = `${BASE_URL}/birthday?apikey=${JKT48_API_KEY}&priority_token=${PRIORITY_TOKEN}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: { 'Accept': 'application/json' }
    });
    return await handleResponse(res);
  } catch (error) {
    console.error("fetchBirthday fetch error:", error.message);
    return [];
  }
};

export const isErine = (name) => {
  if (!name) return false;
  const n = name.toLowerCase();
  return n.includes('erine') || n.includes('catherina') || n.includes('vallencia') || n.includes('kurniawan');
};
