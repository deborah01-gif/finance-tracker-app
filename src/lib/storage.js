const KEY = 'ft:transactions:v1'
export function loadTransactions(){ try{ const raw = localStorage.getItem(KEY); return raw? JSON.parse(raw): [] }catch(e){ return [] } }
export function saveTransactions(list){ try{ localStorage.setItem(KEY, JSON.stringify(list)) }catch(e){} }
