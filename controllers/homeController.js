const homeController = {
    index: (req, res) => {
        res.render('home/index', {
            titulo: 'Home TodoStock S.A.'
        });
    }
};

export default homeController;