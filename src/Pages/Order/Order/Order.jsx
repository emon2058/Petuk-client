import { useParams } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import OrderImg from '../../../assets/order/order.jpg';
import useMenu from '../../../hooks/useMenu';
import Cover from '../../Shared/Cover/Cover';
import OrderTab from '../OrderTab/OrderTab';
import { useState } from 'react';

const Order = () => {
    const categories = ['seafood', 'mexican', 'chinese', 'american', 'drinks'];
    const { category } = useParams();
    const initialCategory = categories.indexOf(category);
    const [tabIndex, setTabIndex] = useState(initialCategory);
    const [menu] = useMenu();

    const seafood = menu.filter(item => item.category === 'seafood')
    const mexican = menu.filter(item => item.category === 'mexican')
    const chinese = menu.filter(item => item.category === 'chinese')
    const american = menu.filter(item => item.category === 'american')
    const drink = menu.filter(item => item.category === 'drinks')

    return (
        <div>
            <Cover img={OrderImg} title="Our Shop"></Cover>
            <h1>{menu.length}   hg</h1>
            {/* name of each tab group should be unique */}
            <Tabs defaultIndex={tabIndex} onSelect={(index) => setTabIndex(index)}>
                <TabList>
                    <Tab>seafood</Tab>
                    <Tab>mexican</Tab>
                    <Tab>chinese</Tab>
                    <Tab>american</Tab>
                    <Tab>drinks</Tab>
                </TabList>
                <TabPanel>
                    <OrderTab items={seafood} ></OrderTab>
                </TabPanel>
                <TabPanel>
                    <OrderTab items={mexican} ></OrderTab>
                </TabPanel>
                <TabPanel>
                    <OrderTab items={chinese} ></OrderTab>
                </TabPanel>
                <TabPanel>
                    <OrderTab items={american}></OrderTab>
                </TabPanel>
                <TabPanel>
                    <OrderTab items={drink} ></OrderTab>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default Order;
