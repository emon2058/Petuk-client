import { Helmet } from 'react-helmet-async';
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import useMenu from '../../../hooks/useMenu';
import MenuCategory from '../MenuCategory/MenuCategory';
import seafoodImg from '../../../assets/Menu/pizza-bg.jpg';
import mexicanImg from '../../../assets/Menu/soup-bg.jpg';
import chineseImg from '../../../assets/Menu/salad-bg.jpg';
import americanImg from '../../../assets/Menu/dessert-bg.jpeg';
import menuImg from '../../../assets/Menu/menu-bg.jpg';
import Cover from '../../Shared/Cover/Cover';

const Menu = () => {
    const [menu] = useMenu();
    const seafood = menu.filter(item => item.category === 'seafood')
    const mexican = menu.filter(item => item.category === 'mexican')
    const chinese = menu.filter(item => item.category === 'chinese')
    const american = menu.filter(item => item.category === 'american')
    const offered = menu.filter(item => item.category === 'offered')
    return (
        <div>
            <Helmet>
                <title> Petuk | Menu</title>
            </Helmet>
            <Cover img={menuImg} title="Our Menu"></Cover>
            <SectionTitle subtitle="Don't Miss " title="Today's Offer"></SectionTitle>
            <h1>THis is menu {menu.length}</h1>
            <MenuCategory items={offered}></MenuCategory>
            <MenuCategory items={seafood} img={seafoodImg} title="seafood"></MenuCategory>
            <MenuCategory items={mexican} img={mexicanImg} title="mexican"></MenuCategory>
            <MenuCategory items={chinese} img={chineseImg} title="chinese"></MenuCategory>
            <MenuCategory items={american} img={americanImg} title="american"></MenuCategory>
        </div>
    );
};

export default Menu;