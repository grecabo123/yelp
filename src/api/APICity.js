import swal from "sweetalert";

export const GETSearchCity = async (city, setResults,apiUrl,apiKey,setLoading,history) => {
  try {
    const response = await fetch(`${apiUrl}/businesses/search?location=${city}&radius=8000`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
        swal("Warning",'Location not found', 'warning');
        history.push(`/`)
        setLoading(false)
    }
    const data = await response.json();
    setResults(data.businesses);
    setLoading(false)
  } catch (error) {
    console.error('Fetch error:', error);
  }
};