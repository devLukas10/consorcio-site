import * as React from 'react';
import HomeHeader from '../../components/Layout/Header/Home-header';
import FooterComponent from '../../components/Layout/Footer/Footer-component';
import { BiSolidHeart } from 'react-icons/bi';
import FilterComponent from '../../components/miniet/Filter-component';
import MinCatalogoCard from '../../components/Cards/Min-catalog-card';

const ShopFavorites = () => {
    return (
        <>
            <HomeHeader title={'Favorites'} />
            {/* */}
            <div className="flex w-full h-screen items-center justify-center">
               <h2 className="text-[30px] text-gray-500" >Em construção..</h2>
            </div>
            <FooterComponent screen={'is-desktop'} />
        </>
    );
}

export default ShopFavorites;