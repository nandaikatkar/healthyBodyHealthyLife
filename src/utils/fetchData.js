export const exerciseOptions = {
  
    method: 'GET',
    headers: {
      'x-rapidapi-key': process.env.REACT_APP_RAPID_API_KEY,
      'x-rapidapi-host': 'exercisedb.p.rapidapi.com'
    }
  
  };
  
  export const youtubeOptions = {
    
      method: 'GET',
      headers: {
        'x-rapidapi-key': 'fd7a1f7fb7mshd38229757690a18p1039a0jsn296e84986d9b',
        'x-rapidapi-host': 'youtube-search-and-download.p.rapidapi.com'
      }
    
  };
  
  export const fetchData = async (url, options) => {
    const res = await fetch(url, options);
    const data = await res.json();
  
    return data;
  };