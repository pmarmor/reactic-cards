import React from 'react';
import ReactDOM from 'react-dom/client';
import Card from './Card.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
    <Card styles={{ background: 'linear-gradient(119deg, rgba(70, 255, 86, 1) 0%, rgba(207, 33, 33, 1) 100%)' }}
        className='cardtest'
    >
    </Card>
);
