import React, {Fragment} from 'react';
import Header from '../../components/header'
import PageTitle from '../../components/pagetitle'
import Footer from '../../components/footer'
import Scrollbar from '../../components/scrollbar'


const BlogPage =() => {
    return(
        <Fragment>
            <Header/>
            <PageTitle pageTitle={'Coming Soon'} pagesub={'Blog'}/>
            <Footer/>
            <Scrollbar/>
        </Fragment>
    )
};
export default BlogPage;

