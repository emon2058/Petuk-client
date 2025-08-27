import featured from '../../../assets/featured.jpg'
import SectionTitle from '../../../components/SectionTitle/SectionTitle';
const Featured = () => {
    return (
        <div>
            <SectionTitle subtitle="check it out" title="Featured Item" />
            <div className='flex mx-auto my-10 justify-center  items-center px-30'>
                <div>
                    <img src={featured} alt="" />
                </div>
                <div>
                    <p className='text-center'>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est deserunt mollitia, voluptas quaerat velit doloremque debitis placeat, cumque sapiente corrupti libero id ea explicabo, nesciunt quod magnam cupiditate! Molestiae, veniam.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Featured;