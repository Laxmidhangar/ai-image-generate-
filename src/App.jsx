import { useState } from 'react';
import axios from 'axios';

function App() {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);

  const generateImage = async () => {
    if (!prompt) {
      alert('Please write some text!');
      return;
    }

    setLoading(true);
    setImage('');

    const options = {
      method: 'POST',
      url: 'https://ai-text-to-image-generator-flux-free-api.p.rapidapi.com/aaaaaaaaaaaaaaaaaiimagegenerator/quick.php',
      headers: {
        'x-rapidapi-key': '4a4e712d2amsh1348cd659f7d674p183f31jsnfe3bf55ef11f',
        'x-rapidapi-host': 'ai-text-to-image-generator-flux-free-api.p.rapidapi.com',
        'Content-Type': 'application/json'
      },
      data: {
        prompt: prompt,
        style_id: 4,
        size: '1-1'
      }
    };

    try {
      const response = await axios.request(options);
      const results = response.data.final_result;
      
      if (results && results.length > 0) {
        const firstItem = results[0];
        if (typeof firstItem === 'object') {
          const possibleUrl = Object.values(firstItem).find(val => typeof val === 'string' && val.startsWith('http'));
          if (possibleUrl) setImage(possibleUrl);
        } else if (typeof firstItem === 'string') {
          setImage(firstItem);
        }
      }
    } catch (error) {
      console.error('API Error:', error);
      alert('There was a problem generating the image.!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🎨 AI Image Generator</h1>
        <p style={styles.subtitle}>Transform your thoughts into beautiful images.</p>
        
        <div style={styles.inputContainer}>
          <input 
            type="text" 
            placeholder="उदा. Iron Man, Futuristic City, Cute Cat..." 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            style={styles.input}
          />
          
          <button 
            onClick={generateImage}
            disabled={loading}
            style={{
              ...styles.button,
              opacity: loading ? 0.7 : 1,
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? 'They are making...' : 'Generate 🚀'}
          </button>
        </div>

        <div style={styles.imageArea}>
          {loading && (
            <div style={styles.loadingBox}>
              <div style={styles.spinner}></div>
              <p style={{ marginTop: '15px', color: '#666', fontWeight: '500' }}>
                ✨ The image is being generated; please wait 5–10 seconds...
              </p>
            </div>
          )}

          {image && !loading && (
            <div style={styles.resultBox}>
              <h3 style={styles.resultTitle}>Your impressive image:</h3>
              <img 
                src={image} 
                alt="AI Result" 
                style={styles.image} 
              />
              <br />
              <a 
                href={image} 
                target="_blank" 
                rel="noreferrer" 
                style={styles.downloadBtn}
              >
                ⬇️ Watch in HD / Download
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    padding: '20px'
  },
  card: {
    background: 'rgba(50, 231, 210, 0.95)',
    padding: '40px',
    borderRadius: '20px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
    maxWidth: '550px',
    width: '100%',
    textAlign: 'center'
  },
  title: {
    margin: '0',
    color: '#333',
    fontSize: '28px',
    fontWeight: '700'
  },
  subtitle: {
    color: '#666',
    marginTop: '5px',
    marginBottom: '30px',
    fontSize: '14px'
  },
  inputContainer: {
    display: 'flex',
    gap: '10px',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: '25px'
  },
  input: {
    flex: '1',
    padding: '14px 18px',
    fontSize: '15px',
    borderRadius: '12px',
    border: '2px solid #1f6514',
    outline: 'none',
    transition: 'all 0.3s'
  },
  button: {
    padding: '14px 24px',
    fontSize: '15px',
    fontWeight: '600',
    backgroundColor: '#667eea',
    color: '#9c070f',
    border: 'none',
    borderRadius: '50px',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
    transition: 'transform 0.2s'
  },
  imageArea: {
    marginTop: '20px'
  },
  loadingBox: {
    padding: '30px 0'
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '4px solid #f3f3f3',
    borderTop: '4px solid #667eea',
    borderRadius: '50%',
    margin: '0 auto',
    animation: 'spin 1s linear infinite'
  },
  resultBox: {
    marginTop: '10px'
  },
  resultTitle: {
    color: '#444',
    marginBottom: '15px',
    fontSize: '16px'
  },
  image: {
    width: '100%',
    maxHeight: '380px',
    objectFit: 'cover',
    borderRadius: '15px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
  },
  downloadBtn: {
    display: 'inline-block',
    marginTop: '15px',
    color: '#667eea',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '14px'
  }
};

export default App;