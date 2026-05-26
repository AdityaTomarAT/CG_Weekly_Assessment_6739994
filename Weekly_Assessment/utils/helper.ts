
export async function customWait(ms:number){
  return new Promise(resolve => setTimeout(resolve, ms));
}
