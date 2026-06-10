import React from 'react';
import GalleryCard from './GalleryCard';

// Import your 20 images from the Images folder
// Example imports (you will replace these with your actual file names):
import img1 from '../Images/masala-chai.jpg';
import img2 from '../Images/green-tea.jpg';
import img3 from '../Images/kulhad-masala-chai.jpg';
import img4 from '../Images/gud-chai.jpg';
import img5 from '../Images/sugar-free-chai.jpg';
import img6 from '../Images/mango-milk-shake.jpg';
import img7 from '../Images/orange-drink.jpg';
import img8 from '../Images/masala-pes-sharbat.jpg';
import img9 from '../Images/kala-khatta-sharbat.jpg';
import img10 from '../Images/nimbu-sharbat.jpg';
import img11 from '../Images/shahi-thandai.jpg'



const galleryItems = [
  { id: 1, name: 'Masala Chai', image: img1 },
  { id: 2, name: 'Green Tea', image: img2 },
  { id: 3, name: 'Kadak Chai', image: img3 },
  { id: 4, name: 'Ghud chai', image: img4 },
  {id: 5, name: 'Sugar free chai', image: img5 },
  {id: 6, name: 'Mango Milk Shake', image: img6 },
  {id: 7, name: 'Orange Drink', image: img7 },
  {id: 8, name: 'Masala Pes Sharbat', image: img8 },
  {id: 9, name: 'Kala Khatta Sharbat', image: img9 },
  {id: 10, name: 'Nimbu Sharbat', image: img10 },
  {id: 11, name: 'Shahi Thandai', image: img11 },
  {id: 12, name: 'coffee', image: 'https://www.chaiamrittulya.com/img/coffee.jpg'},
  {id: 13, name: 'Orange shake', image: 'https://www.chaiamrittulya.com/img/orange-shake.jpg'},
  {id: 14, name: 'cold coffee', image: 'https://www.chaiamrittulya.com/img/cold-coffee.jpg'},
  {id:15, name: 'Badam Shake', image: 'https://www.chaiamrittulya.com/img/badam-shake.jpg'},
  {id: 16, name: 'Chocolate milk Shake', image: 'https://www.chaiamrittulya.com/img/chocolate-milk-shake.jpg'},
  {id: 17, name: 'Tulsi Tea', image: 'https://www.chaiamrittulya.com/img/tulsi-tea.jpg'},
  {id: 18, name: 'Chocolate Tea', image: 'https://www.chaiamrittulya.com/img/chocolate-tea.jpg'},
  {id: 19, name: 'Black Tea', image: 'https://www.chaiamrittulya.com/img/black-tea.jpg'},
    {id: 20, name: 'Lemon Tea', image: 'https://www.chaiamrittulya.com/img/lemon-tea.jpg'},
];

const GalleryContent = () => {
  return (
    <section className="py-16 px-4 md:px-8 bg-white">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((item) => (
            <GalleryCard key={item.id} image={item.image} name={item.name} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryContent;