import { useState } from 'react'
import UserCard from './components/UserCard'
import ProductCard from './components/ProductCard'
import './App.css' 
import profileuser from './assets/image/517766910_122210287034114515_8831612732399921221_n.jpg'

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const users = [
    {
      id: 1,
      name: 'เดชาธร เล้าสมบูรณ์',
      role: 'Programmer',
      email: 'dechathrleasmburn@gmail.com',
      phone: '064-263-9995',
      image: profileuser
    }
  ];

  const products = [
    {
      id: 1,
      name: 'Levi\'s 501 Original',
      price: 4500,
      category: 'Denim',
      description: 'กางเกงยีนส์ทรงคลาสสิก ขาตรง ผ้าเดนิมคุณภาพสูง ไม่ยืด',
      image: 'https://levi.co.th/cdn/shop/files/levis-womens-501-original-jeans-125010438_16_LE_FV_3558X2000.progressive.jpg?v=1713351839'
    },
    {
      id: 2,
      name: 'Diesel Sleenker Skinny',
      price: 12900,
      category: 'Denim',
      description: 'กางเกงยีนส์สกินนี่ฟิตทันสมัย ดีไซน์ดุดัน ผ้า Stretch เพื่อความสบาย',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-JblOXOo05rOaZ_94Squwpgm2FPck2bcQfA&s'
    },
    {
      id: 3,
      name: 'Nudie Grim Tim Dry',
      price: 6800,
      category: 'Denim',
      description: 'ยีนส์ Dry Organic Cotton ทรงกระบอกเล็ก ผ้าดิบจากสวีเดน',
      image: 'https://the-adjective.com/cdn/shop/files/kcCZs6uHSr5NF2GJVaUHka.png?v=1759301269'
    },
    {
      id: 4,
      name: 'Polo Ralph Lauren Chino',
      price: 5200,
      category: 'Chinos',
      description: 'กางเกงชีโน่สลิมฟิต คลาสสิก เหมาะสำหรับลุค Smart-Casual',
      image: 'https://dtcralphlauren.scene7.com/is/image/PoloGSI/s7-1386707_alternate3?$rl_4x5_pdp$'
    },
    {
      id: 5,
      name: 'Hugo Boss Maine Regular',
      price: 8900,
      category: 'Chinos',
      description: 'กางเกงทรง Regular Fit ผ้าคอตตอนผสมยืดหยุ่น เนื้อสัมผัสหรูหรา',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD_13dhPJUO-Kt8LzIcRu_nsjfHMWD1tjStA&s'
    },
    {
      id: 6,
      name: 'Fred Perry Chino',
      price: 3950,
      category: 'Chinos',
      description: 'สไตล์ British Minimalist เรียบง่าย ทรง Tapered Fit',
      image: 'https://images.asos-media.com/products/fred-perry-twill-cropped-tapered-chinos-in-beige/203148271-2?$n_640w$&wid=513&fit=constrain'
    },
    {
      id: 7,
      name: 'Nike Tech Fleece Jogger',
      price: 3800,
      category: 'Joggers',
      description: 'จ็อกเกอร์ผ้า Tech Fleece นวัตกรรมความอบอุ่นและน้ำหนักเบา',
      image: 'https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/e453eae0-08b9-4f05-a5ec-41511bae6ab3/B+NSW+TCH+FLC+JGGR+-+PD.png'
    },
    {
      id: 8,
      name: 'Adidas Tapered Track Pant',
      price: 2990,
      category: 'Joggers',
      description: 'กางเกงวอร์มทรง Tapered ผ้านุ่มสบาย มีแถบ 3-Stripes ด้านข้าง',
      image: 'https://assets.adidas.com/images/w_600,f_auto,q_auto/f45cc26622a0462eb0e9131856c0735f_9366/3-Stripes_Tricot_Regular_Tapered_Track_Pants_Black_JI8809_21_model.jpg'
    },
    {
      id: 9,
      name: 'FOG Essentials Fleece Pant',
      price: 6500,
      category: 'Joggers',
      description: 'กางเกง Fleece ทรงโอเวอร์ไซส์ ดีไซน์ Minimal สุดเท่',
      image: 'https://cdn-images.farfetch-contents.com/27/65/68/30/27656830_57449873_322.jpg'
    },
    {
      id: 10,
      name: 'Ami Paris Carrot Fit',
      price: 18500,
      category: 'Trousers',
      description: 'กางเกงสแล็คทรง Carrot Fit ผ้า Wool ผสม ดูดีมีสไตล์',
      image: 'https://image.goxip.com/7WknnowEw-CLlHPIxK9_jGky-fI=/fit-in/500x500/filters:format(jpg):quality(80):fill(white)/https:%2F%2Fimg.ssensemedia.com%2Fimages%2F241482M191018_1%2Ftaupe-carrot-fit-trousers.jpg'
    },
    {
      id: 11,
      name: 'Acne Studios Wide-Leg',
      price: 15900,
      category: 'Trousers',
      description: 'กางเกงขาบานทรง Wide-Leg สไตล์สแกนดิเนเวียน เรียบหรู',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAKRTQ36hVfyK_49R8K0tgTcHmQgMhHASTsQ&s'
    },
    {
      id: 12,
      name: 'Theory Neoteric Trouser',
      price: 11200,
      category: 'Trousers',
      description: 'กางเกงผ้า Neoteric เทคโนโลยีป้องกันรอยยับ เหมาะสำหรับทำงาน',
      image: 'https://images.bloomingdalesassets.com/is/image/BLM/products/9/optimized/9118319_fpx.tif'
    }
  ];

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="container my-5">
      <div className="text-center mb-5">
          <h1 className="display-4 header-title mb-2">🚀 Dechathon Shop</h1>
      </div>
      
      <section className="mb-5">
        <h2>👥 Our Team</h2>
        <div className="row centered-row-content">
          {users.map((user) => (
            <UserCard
              key={user.id}
              {...user} 
            />
          ))}
        </div>
      </section>
      
      <hr className="my-5" />

      <section>
        <div className="mb-4 d-flex justify-content-between align-items-center flex-wrap">
          <h2>🛍️ Products</h2>
          <div className="btn-group mb-2" role="group">
            {categories.map(category => (
              <button
                key={category}
                type="button"
                className={`btn ${
                  selectedCategory === category 
                    ? 'btn-primary' 
                    : 'btn-outline-primary'
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="row">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              {...product} 
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="alert alert-info mt-4 text-center">
            ไม่มีสินค้าในหมวดหมู่ **{selectedCategory}**
          </div>
        )}
      </section>
      
      <div className="text-center text-muted mt-5 pt-3 border-top">
          <small>&copy; {new Date().getFullYear()} React Workshop</small>
      </div>
    </div>
  )
}

export default App