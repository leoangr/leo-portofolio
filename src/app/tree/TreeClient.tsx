'use client'

import ToggleTheme from "@/components/ToggleTheme"
import ProfileTree from "./ProfileTree";
import LinksTree from "./LinksTree";
import ProductTree from "./ProductTree";
import ServicesTree from "./ServicesTree";
import ContactTree from "./ContactTree";
import FooterTree from "./FooterTree";

const TreeClient = () => {

    return (
        <div className="relative z-10 max-w-md mx-auto px-5 py-10 flex flex-col items-center gap-8">
            {/* theme toggle */}
            {/* <div className="absolute top-5 right-5 p-2 ">
                <ToggleTheme />
            </div> */}

            {/* profile  */}
            <ProfileTree />

            {/* list link */}
            <LinksTree />

            {/* my product */}
            <ProductTree />

            {/* my services */}
            <ServicesTree />

            {/* contact */}
            <ContactTree />

            {/* footer */}
            <FooterTree />
            
        </div>
    )
}

export default TreeClient