/* Makes jQuery accessible via $ using function escope because tray load another lib which creates conflict with jQuery $ */
(function($){

    $.fn.changeElementType = function(newType) {
        var attrs = {};

        $.each(this[0].attributes, function(idx, attr) {
            attrs[attr.nodeName] = attr.nodeValue;
        });

        this.replaceWith(function() {
            return $("<" + newType + "/>", attrs).append($(this).contents());
        });
    };

    Number.prototype.formatMoney = function(precision = 2, decimal = '.', thousands = ',', withCurrency = false) {

        const placeholderRegex = /{{\s*(\w+)\s*}}/;
        const format           = 'R$ {{amount}}';

        let number = this.toFixed(precision);

        let parts         = number.split('.');
        let dollarsAmount = parts[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, `$1${thousands}`);
        let centsAmount   = parts[1] ? decimal + parts[1] : '';
        let value         = dollarsAmount + centsAmount;

        return (withCurrency) ? format.replace(placeholderRegex, value) : value;

    };

    window.theme = {

        ...window.theme,

        settings :{
            lastScrollPosition        : 0,
            storeId                   : 0,
            productVariantsQuantities : null,
            productThumbs             : null,
            productGallery            : null
        },


        /* General */

        recoveryStoreId: function(){
            this.settings.storeId = $('html').data('store');
        },

        resets: function(){

            if($('.box-loja-manutencao').length == 0){

                // logo tray
                let trayLogo = $('.logotray-message a');
                trayLogo.attr('rel', 'noopener').attr('href', trayLogo.attr('href').replace('http', 'https'));

                // modal remove id duplcate

                $('[role="dialog"] .modal-title').removeAttr('id');

                /* Advanced search page */
                $('.page-search #Vitrine input[type="image"]').after('<button type="submit" class="botao-commerce">BUSCAR</button>')
                $('.page-search #Vitrine input[type="image"]').remove();
                $('.advancedSearchFormBTimg').addClass('botao-commerce');

                $('.page-central_senha input[type="image"]').after('<button type="submit" class="botao-commerce">CONTINUAR</button>').remove();
                $('.caixa-cadastro #email_cadastro').attr('placeholder', 'Seu e-mail');

                $('#imagem[src*="filtrar.gif"]').after('<button type="submit" class="botao-commerce">Filtrar</button>');
                $('#imagem[src*="filtrar.gif"]').remove();

                $('input[src*="gerarordem.png"]').after('<button type="submit" class="botao-commerce">Gerar ordem de devolu&ccedil;&atilde;o</button>');
                $('input[src*="gerarordem.png"]').remove();

                if($(window).width() > 768){

                    let altura_header = $('.header').height();

                    if($('html').hasClass('page-home')){
                        $('body > div.application').css('padding-top', altura_header);
                    }else{
                        $('body > div.application').css('padding-top', altura_header);
                        $('.page-content').css('padding-top', '40px');
                    }

                    var banner_progressivo = $('.progressive-discount-banners').val() || false;

                    if(banner_progressivo.length == 0){
                        $('.progressive-discount-banners').remove();
                    }

                }

                if($('.page-listas_evento').length > 0){
                    
                    $('.page-listas_evento .bt-avancar').html('<button class="botao-commerce"> Buscar </button>');
                    $('.page-listas_evento body > div.application > main > div > div > div:nth-child(2) > div:nth-child(4) > div > div.board > a:nth-child(3)').html('<button class="botao-commerce"> Criar Nova Lista </button> &nbsp; ');
                    $('.page-listas_evento body > div.application > main > div > div > div:nth-child(2) > div:nth-child(4) > div > div.board > a:nth-child(4)').html('<button class="botao-commerce"> Gerenciar Lista </button>');

                }

            }

        },

        initMasks: function(){

            let phoneMaskBehavior = function (val) {
                return val.replace(/\D/g, '').length === 11 ? '(00) 00000-0000' : '(00) 0000-00009';
            };

            let phoneMaskOptions = {
                onKeyPress: function(val, e, field, options) {
                    field.mask(phoneMaskBehavior.apply({}, arguments), options);
                }
            };

            $('.phone-mask').mask(phoneMaskBehavior, phoneMaskOptions);

            $('.zip-code-mask').mask('00000-000');

            if($('.carrinho-lateral-contato-cnpj').length > 0){
                $('.carrinho-lateral-contato-cnpj').mask('99.999.999/9999-99');
            }

            if($('.carrinho-lateral-contato-cpf').length > 0){
                $('.carrinho-lateral-contato-cpf').mask('999.999.999-99');
            }

        },

        initLazyload: function(selector = '.lazyload'){
            new LazyLoad({
                elements_selector: selector
            });
        },

        getLoader: function(message = null){
            return `
                <div class="loader show">
                    <div class="spinner">
                        <div class="double-bounce-one"></div>
                        <div class="double-bounce-two"></div>
                    </div>
                    ${ message ? `<div class="message">${message}</div>` : ''}
                </div>`;
        },

        scrollToElement: function (target, adjust = 0) {
            if(target && target !== "#"){

                $("html,body").animate({
                    scrollTop : Math.round($(target).offset().top) - adjust
                }, 600);

            }
        },

        overlay: function(){

            $('[data-toggle="overlay-shadow"]').on('click', function () {

                let target = $($(this).data('target'));
                target.addClass('show').attr('data-overlay-shadow-target', '');

                $('.overlay-shadow').addClass('show');
                $('body').addClass('overflowed');

            });

            $('.overlay-shadow').on('click', function(){
                $('[data-overlay-shadow-target]').removeClass('show').removeAttr('data-overlay-shadow-target');
                $('.overlay-shadow').removeClass('show');
                $('body').removeClass('overflowed');
            });

            $('.close-overlay').on('click', function(){
                $('.overlay-shadow').trigger('click');
            });

        },

        toggleModalTheme: function(){

            $('body').on('click', '[data-toggle="modal-theme"]', function(){
                $($(this).data('target')).addClass('show');
            });

            $('.modal-theme:not(.no-action) .modal-shadow, .modal-theme:not(.no-action) .close-icon').on('click', function(){
                $('.modal-theme').removeClass('show');
            });

        },

        generateBreadcrumb: function(local = ''){

            let items;
            let breadcrumb = '';
            let pageName   = document.title.split(' - ')[0];

            if(local == 'news-page'){
                items = [
                    { text: 'Home',            link: '/'         },
                    { text: 'Not&iacute;cias', link: '/noticias' },
                    { text: pageName }
                ];
            } else {
                items = [
                    { text: 'Home',  link: '/' },
                    { text: pageName }
                ];
            }

            $.each(items, function (index, item){
                if(this.link){

                    breadcrumb += `
                        <li class="breadcrumb-item flex align-center" itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
                            <a itemprop="item" class="t-color" href="${ item.link }">
                                <span itemprop="name">${ item.text }</span>
                            </a>
                            <meta itemprop="position" content="${ index + 1 }" />
                        </li>   
                    `;

                } else {

                    breadcrumb += `
                        <li class="breadcrumb-item flex align-center" itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
                            <span itemprop="name">${ item.text }</span>
                            <meta itemprop="position" content="${ index + 1 }" />
                        </li>          
                    `;

                }
            });

            $('.page-content > .container').prepend(`
                <ol class="breadcrumb flex f-wrap" itemscope itemtype="https://schema.org/BreadcrumbList">
                    ${breadcrumb}
                </ol>
            `);

        },

        processRteElements: function(){

            $(`.col-panel .tablePage, 
               .page-extra .page-content table, 
               .page-extras .page-content table, 
               .board_htm table,
               .rte table,
               .page-noticia table
            `).wrap('<div class="table-overflow"></div>');

            $(`.page-noticia iframe[src*="youtube.com/embed"], 
               .page-noticia iframe[src*="player.vimeo"],
               .board_htm iframe[src*="youtube.com/embed"],
               .board_htm iframe[src*="player.vimeo"],
               .rte iframe[src*="youtube.com/embed"],
               .rte iframe[src*="player.vimeo"]
            `).wrap('<div class="rte-video-wrapper"></div>');

        },

        loadThemeVersion: function(){

            const themeVersion = Cookies.get('theme-version');

            if(themeVersion){
                $('html').attr('data-tray-theme-version', themeVersion);
                return;
            }

        },

        /* Scroll behavior */

        setCorrectHeaderDesk: function(){

            let internal     = this;
            let deltaOne     = 32;
            let deltaTwo     = 152;
            let header       = $('.header');
            let nav          = $('.header .nav');
            let navbarHeight = $('.header').outerHeight() * 2;
            let position     = $(window).scrollTop();

            (position > deltaOne) ? header.addClass('hide-top-bar') : header.removeClass('hide-top-bar');
            (position > deltaTwo) ? header.addClass('fixed')        : header.removeClass('fixed');

            if(position > internal.settings.lastScrollPosition || position <= navbarHeight){
                nav.removeClass('show-nav');
            }
            else if(position > navbarHeight) {
                nav.addClass('show-nav');
            }

            internal.settings.lastScrollPosition = position;

        },

        setCorrectHeaderMobile: function(){

            // let header       = $('.header');
            // let headerMobile = $('.header-mobile');
            // let headerHeight = $('.header').outerHeight() + 20;
            // let position     = $(window).scrollTop() - 20;

            // if(position > headerHeight){
            //     headerMobile.addClass('show');
            //     header.addClass('not-visible');
            // } else {
            //     headerMobile.removeClass('show');
            //     header.removeClass('not-visible');
            // }
            
            let header       = $('.header');
        
            if($('.cabecalho-mobile').length > 0){
                var headerMobile = $('.cabecalho-mobile');
            } else{
                var headerMobile = $('.header-mobile');
            }
            
            let headerHeight = $('.header').outerHeight() + 20;
            let position = $(window).scrollTop() - 20;
            let maxHeight = $(document).height() - 1100;
        
            if(position > headerHeight && position < maxHeight){
                headerMobile.addClass('show');
                header.addClass('not-visible');
            } else {
                headerMobile.removeClass('show');
                header.removeClass('not-visible');
            }
        },

        scrollHeader: function () {

            let internal = this;

            if($(window).width() >= 768){
                this.setCorrectHeaderDesk();
            } else {
                this.setCorrectHeaderMobile();
            }

            $(window).on('scroll', function(){

                if($(window).width() >= 768){
                    internal.setCorrectHeaderDesk();
                } else {

                    internal.setCorrectHeaderMobile();

                    var scrollHeight = $(document).height();
                    var scrollPosition = $(window).height() + $(window).scrollTop();
                    var scrollPositionBottom = (scrollHeight - scrollPosition) / scrollHeight;

                    if (scrollPositionBottom <= 0.026) {
                        $('.box-opcoes-flutuantes').hide();
                    }else{
                        $('.box-opcoes-flutuantes').show();
                    }

                }

            });

        },

        /* Main menu */
        fixSubcategoriesHeight: function(){

            let topContent   = $('.header').height();
            let windowHeight = $(window).height();
            let extraMargin  = 30;

            $('.nav .list > .first-level.sub .second-level').css('max-height', windowHeight - topContent - extraMargin);

        },

        mainMenu: function(){

            let internal = this;

            this.fixSubcategoriesHeight();

            $(window).on('resize', function(){
                internal.fixSubcategoriesHeight();
            });

        },

        mainMenuMobile: function(){

            $('.nav-mobile .first-level > .sub > a').on('click', function(event){

                let item = $(this).parent();

                item.toggleClass('show');

                if(item.hasClass('show')){
                    item.children('.sub').slideDown();
                } else {
                    item.children('.sub').slideUp();
                }

                event.preventDefault();
                return false;

            });

        },

        /* Index */
        bannerHome: function(){
            if($('.banner-home').length){

                let slideshow  = $('.banner-home');
                let size       = $('.swiper-slide', slideshow).length;
                let settings   = slideshow.data('settings');

                if(size > 0){

                    new Swiper('.banner-home .swiper-container', {
                        preloadImages : false,
                        loop          : true,
                        autoHeight    : true,
                        effect        : 'slide',
                        autoplay :{
                            delay: settings.timer,
                            disableOnInteraction : false
                        },
                        lazy :{
                            loadPrevNext: true,
                        },
                        pagination: {
                            el                : '.banner-home .dots',
                            bulletClass       : 'dot',
                            bulletActiveClass : 'dot-active',
                            clickable         : !settings.isMobile
                        },
                        navigation: {
                            nextEl: '.swiper-button-next',
                            prevEl: '.swiper-button-prev',
                        },
                    });

                    if(settings.stopOnHover){

                        $('.banner-home .swiper-container').on('mouseenter', function(){
                            (this).swiper.autoplay.stop();
                        });

                        $('.banner-home .swiper-container').on('mouseleave', function(){
                            (this).swiper.autoplay.start();
                        });

                    }
                }

            }
        },

        /* Banner mini */
        bannerMini: function(){
            if($('.swiper-banners-mini').length){

                let slideshow  = $('.swiper-banners-mini');
                let size       = $('.swiper-slide', slideshow).length;

                if(size > 0){

                    new Swiper('.swiper-banners-mini', {
                        slidesPerView: 4,
                        speed: 400,
                        preloadImages : false,
                        loop          : false,
                        effect        : 'slide',
                        spaceBetween: 10,
                        observer: true,
                        observeParents: true,
                        lazy :{
                            loadPrevNext: true,
                        },
                        pagination: {
                            el                : '.swiper-banners-mini .dots',
                            bulletClass       : 'dot',
                            bulletActiveClass : 'dot-active',
                            clickable         : true
                        },
                        navigation: {
                            nextEl: '.swiper-banners-mini .next',
                            prevEl: '.swiper-banners-mini .prev',
                        },
                        breakpoints :{
                              0  :{ slidesPerView : 1},
                            465  :{ slidesPerView : 2},
                            765  :{ slidesPerView : 3},
                           1000  :{ slidesPerView : 4},
                        }
                    });
                  
                }

            }
        },

        storeReviewsIndex: function(){
            if(!$('.section-avaliacoes .dep_lista').length){

                $('.section-avaliacoes').remove();

            } else {
               
                $('.dep_lista').changeElementType('div');
                $('.dep_item').changeElementType('div');

                $('.dep_item').addClass('swiper-slide');
                $('.section-avaliacoes .dep_lista').addClass('swiper-wrapper').wrap('<div class="swiper-container"></div>');
                
                /* $('.section-avaliacoes .swiper-container').append(`
                    <div class="prev">
                        <i class="icon icon-arrow-left"></i>
                    </div>
                    <div class="next">
                        <i class="icon icon-arrow-right"></i>
                    </div>            
                    <div class="dots"></div>
                `); */

                /* let swiper = new Swiper('.section-avaliacoes .swiper-container', {
                    slidesPerView: 3,
                    lazy: {
                        loadPrevNext: true,
                    },
                    navigation: {
                        nextEl: '.section-avaliacoes .next',
                        prevEl: '.section-avaliacoes .prev'
                    },
                    loop: false,
                    breakpoints :{
                        0 :{
                            slidesPerView : 1,
                        },
                        600 :{
                            slidesPerView : 2,
                        },
                        1000 :{
                            slidesPerView : 3,

                        }
                    },
                    // pagination: {
                    //     el                : '.section-avaliacoes .dots',
                    //     type              : 'bullets',
                    //     bulletClass       : 'dot',
                    //     bulletActiveClass : 'dot-active',
                    //     clickable         : false
                    // },
                    on: {
                        init: function () {
                            $('.section-avaliacoes').addClass('show');
                        },
                    }
                }); */

                $('.section-avaliacoes').addClass('show');

                $('.section-avaliacoes .dep_dados').wrap('<a href="/depoimentos-de-clientes" title="Ver depoimento"></a>');
                $('.dep_lista li:hidden').remove();

            }
        },

        loadNews: function(){

            if($('.section-news').length || $('.noticias').length){

                let dataFiles = $('html').data('files');

                $.ajax({
                    url     : `/loja/busca_noticias.php?loja=${this.settings.storeId}&${dataFiles}`,
                    method  : 'get',
                    success : function(response){

                        let target;
                        let news;

                        if(!$(response).find('.noticias').length){
                            $('.section-news').remove();
                            return;
                        }

                        target = $('.section-news .news-content .swiper-wrapper');
                        news   = $($(response).find('.noticias'));

                        news.find('li:nth-child(n+6)').remove();
                        news.find('li').wrapInner('<div class="swiper-slide"><div class="box-noticia"></div></div>');
                        news.find('.swiper-slide').unwrap();
                        news = news.contents();

                        /* news.each(function (index, news){
                            let image  = $(news).find('img').closest('div').remove();
                        }); */

                        target.append(news);

                        new Swiper('.section-news .news-content', {
                            spaceBetween: 10,
                            lazy : {
                                loadPrevNext: true,
                            },
                            pagination: {
                                el                : '.news-content .dots',
                                type              : 'bullets',
                                bulletClass       : 'dot',
                                bulletActiveClass : 'dot-active',
                                clickable         : false
                            },
                            breakpoints: {
                                0: {
                                    slidesPerView: 1
                                },
                                550: {
                                    slidesPerView: 2
                                },
                                768: {
                                    slidesPerView: 3
                                }
                            }
                        });

                    }
                });

            }
        },

        /* Marcas */
        loadMarcas: function(){

            if($('.section-marcas').length > 0){
                if($('.c-marcas').length > 0){
                    let qtde_itens = (window.innerWidth < 600) ? 2 : (window.innerWidth < 900) ? 3 : 6;
                    let qtdMarcas = $('.section-marcas .slides > li').length;
                    let habilitar = false;
                    
                    if(qtde_itens == 2 && qtdMarcas >= qtde_itens){
                        habilitar = true;    
                    } else if(qtde_itens == 3 && qtdMarcas >= qtde_itens){
                        habilitar = true;
                    }else if(qtde_itens == 6 && qtdMarcas >= qtde_itens){
                        habilitar = true;
                    }else{
                        $('.flexslider-marcas').removeClass('flexslider');
                        $('.flexslider-marcas .slides').attr('style', 'width: 100%; display: flex; justify-content: center;');
                        $('.flexslider-marcas .slides img').attr('style', 'max-width: 180px;');
                    }
                    
                    if(habilitar){
                        
                        let w_marcas = $('.marcas-content').width() / qtde_itens;
                        
                        $('.flexslider-marcas').flexslider({
                            directionNav: true,
                            controlNav: true,
                            animation: "slide",
                            animationSpeed: 400,
                            animationLoop: false,
                            itemWidth: w_marcas,
                            itemMargin: 0,
                            minItems: qtde_itens, // use function to pull in initial value
                            maxItems: qtde_itens, // use function to pull in initial value
                        });
        
                        setTimeout(function(){
                            $('.flex-direction-nav a').text('');
                        }, 100);
                    }
                }else{
                    let qtde_itens = (window.innerWidth < 600) ? 2 : (window.innerWidth < 900) ? 3 : 6;
                    let w_marcas = $('.marcas-content').width() / qtde_itens;
                    
                    $('.flexslider-marcas').flexslider({
                        directionNav: true,
                        controlNav: true,
                        animation: "slide",
                        animationSpeed: 400,
                        animationLoop: false,
                        itemWidth: w_marcas,
                        itemMargin: 0,
                        minItems: qtde_itens, // use function to pull in initial value
                        maxItems: qtde_itens, // use function to pull in initial value
                    });
    
                    setTimeout(function(){
                        $('.flex-direction-nav a').text('');
                    }, 100);
                }
            }
            
        },

        /* Banner Tarja Personalizado */

        bannerTarjaSwiper: function(){

            if($('.banner-tarja-swiper').length > 0){

                new Swiper('.banner-tarja-swiper .swiper-container', {
                    preloadImages : false,
                    loop          : true,
                    autoHeight    : true,
                    effect        : 'slide',
                    lazy :{
                        loadPrevNext: true,
                    },
                    pagination: {
                        el                : '.banner-tarja-swiper .dots',
                        bulletClass       : 'dot',
                        bulletActiveClass : 'dot-active',
                        clickable         : true
                    },
                    navigation: {
                        nextEl: '.swiper-button-next',
                        prevEl: '.swiper-button-prev',
                    },
                    breakpoints: {
                        0: {
                            slidesPerView: 1
                        },
                        620: {
                            slidesPerView: 2
                        },
                        940: {
                            slidesPerView: 3
                        },
                        1200: {
                            slidesPerView: 5
                        },
                    }
                });

            }

        },

        /* Categorias */
       loadCategorias: function(){

            if($('.section-categorias').length > 0){
                if($('.c-categorias').length > 0){
                    let qtde_itens = (window.innerWidth < 600) ? 2 : (window.innerWidth < 900) ? 3 : 6;
                    let qtdCategorias = $('.section-categorias .slides > li').length;
                    let habilitar = false;
                    
                    if(qtde_itens == 2 && qtdCategorias >= qtde_itens){
                        habilitar = true;    
                    } else if(qtde_itens == 4 && qtdCategorias >= qtde_itens){
                        habilitar = true;
                    }else if(qtde_itens == 8 && qtdCategorias >= qtde_itens){
                        habilitar = true;
                    }else{
                        $('.flexslider-categorias').removeClass('flexslider');
                        $('.flexslider-categorias .slides').attr('style', 'width: 100%; display: flex; justify-content: center;');
                        $('.flexslider-categorias .slides img').attr('style', 'max-width: 165px;');
                    }
                    
                    if(habilitar){
                        let w_categorias = $('.categorias-content').width() / qtde_itens;
                        
                        $('.flexslider-categorias').flexslider({
                            directionNav: true,
                            controlNav: true,
                            animation: "slide",
                            animationSpeed: 400,
                            animationLoop: false,
                            itemWidth: w_categorias,
                            itemMargin: 0,
                            minItems: qtde_itens, // use function to pull in initial value
                            maxItems: qtde_itens, // use function to pull in initial value
                        });
                    }
                }else{
                    let qtde_itens = (window.innerWidth < 600) ? 2 : (window.innerWidth < 900) ? 3 : 6;
                    let w_categorias = $('.categorias-content').width() / qtde_itens;
                    
                    $('.flexslider-categorias').flexslider({
                        directionNav: true,
                        controlNav: true,
                        animation: "slide",
                        animationSpeed: 400,
                        animationLoop: false,
                        itemWidth: w_categorias,
                        itemMargin: 0,
                        minItems: qtde_itens, // use function to pull in initial value
                        maxItems: qtde_itens, // use function to pull in initial value
                    });
                }
            }
            
        },

        /* Vitrine */
        loadShowCase: function(){

            if($('.showcase-slide').length > 0){

                let qtde_itens;

                if(window.innerWidth < 500){
                    qtde_itens = 2;
                }else if(window.innerWidth < 769){
                    qtde_itens = 3;
                }else{
                    qtde_itens = 4;
                }
                
                $('.showcase-slide').flexslider({
                    slideshow: false,
                    directionNav: true,
                    controlNav: true,
                    animation: "slide",
                    animationSpeed: 400,
                    animationLoop: false,
                    itemWidth: qtde_itens,
                    itemMargin: 0,
                    minItems: qtde_itens, // use function to pull in initial value
                    maxItems: qtde_itens, // use function to pull in initial value
                });

                setTimeout(function(){

                    var altura = 0;

                    $('.showcase-slide .product').each(function(k, item){
                        if($(item).height() > altura){
                            altura = $(item).height();
                        }
                    });

                    altura += 20;

                    $('.showcase-slide .slides li.item').width('100%');
                    $('.showcase-slide .product').css('min-height', altura);
                    $('.showcase-slide .product').removeClass('show-down');

                    $('.flex-direction-nav a').text('');
                }, 1000);
            }
            
        },

        /* Comentarios de Clientes */
        comentarios: function(){
            if($('.swiper-comentarios').length){
        
                var slideshow  = $('.swiper-comentarios');
                var size       = $('.swiper-slide', slideshow).length;
        
                if(size > 0){
        
                    new Swiper('.swiper-comentarios', {
                        slidesPerView: 4,
                        speed: 400,
                        preloadImages : false,
                        loop          : false,
                        effect        : 'slide',
                        spaceBetween: 10,
                        observer: true,
                        observeParents: true,
                        lazy :{
                            loadPrevNext: true,
                        },
                        pagination: {
                            el                : '.swiper-comentarios .dots',
                            bulletClass       : 'dot',
                            bulletActiveClass : 'dot-active',
                            clickable         : true
                        },
                        navigation: {
                            nextEl: '.swiper-comentarios .next',
                            prevEl: '.swiper-comentarios .prev',
                        },
                        breakpoints :{
                              0  :{ slidesPerView : 1},
                            465  :{ slidesPerView : 1},
                            765  :{ slidesPerView : 2},
                           1000  :{ slidesPerView : 3},
                        }
                    });
        
                    var marginnavigation = (jQuery('.comentarios-itens').height()-48)/2;
        
                    jQuery('.swiper-comentarios .prev, .swiper-comentarios .next').css({ 'bottom':'unset', 'margin-top':marginnavigation });
                  
                }
        
            }
        },

        loadPaginaManutencaoTimer: function(){

            if($('.box-loja-manutencao-timer').length > 0){
            
                $('.box-loja-manutencao-timer').each(function(k, item){
                    
                    var data_final = new Date($(item).attr('data-final')+'T23:59:59').getTime();
                    
                    var x = setInterval(function() {
                    
                        var agora = new Date().getTime();
        
                        var t = data_final - agora; 
                        var dias = Math.floor(t / (1000 * 60 * 60 * 24)); 
                        var horas = Math.floor((t%(1000 * 60 * 60 * 24))/(1000 * 60 * 60)); 
                        var minutos = Math.floor((t % (1000 * 60 * 60)) / (1000 * 60)); 
                        var segundos = Math.floor((t % (1000 * 60)) / 1000);

                        div_timer = '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> <strong> '+dias+' </strong> Dias </div> </div>';
                        div_timer += '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> <strong> '+horas+' </strong> H </div> </div>';
                        div_timer += '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> <strong> '+minutos+' </strong> M </div> </div>';
                        div_timer += '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> <strong> '+segundos+' </strong> S </div> </div>';
                        
                        $(item).html(div_timer);
                        
                        if (t < 0) { 
                            clearInterval(x); 
                            $(item).remove(); 
                        }
                        
                    }, 1000);
                    
                });
                
            }

        },

        loadPaginaProdutoTimer: function(){

            if($('.produto-timer-promocao').length > 0){
            
                $('.produto-timer-promocao').each(function(k, item){
                    
                    if($(item).attr('data-inicial').length > 0 && $(item).attr('data-final').length > 0){
                    
                        var data_final = new Date($(item).attr('data-final')+'T23:59:59').getTime();
                        
                        var x = setInterval(function() {
                        
                            var agora = new Date().getTime();
            
                            var t = data_final - agora; 

                            if (t < 0) { 
                                clearInterval(x); 
                                // $(item).html('Promo&ccedil;&atilde;o Expirada.'); 
                                $(item).remove(); 
                            }else{

                                var dias = Math.floor(t / (1000 * 60 * 60 * 24)); 
                                var horas = Math.floor((t%(1000 * 60 * 60 * 24))/(1000 * 60 * 60)); 
                                var minutos = Math.floor((t % (1000 * 60 * 60)) / (1000 * 60)); 
                                var segundos = Math.floor((t % (1000 * 60)) / 1000);
                
                                var div_timer = '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> <strong>'+dias+'</strong> Dias </div> </div>';
                                div_timer += '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> <strong>'+horas+'</strong> Hrs </div> </div>';
                                div_timer += '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> <strong>'+minutos+'</strong> Min </div> </div>';
                                div_timer += '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> <strong>'+segundos+'</strong> Seg </div> </div>';
                                
                                $(item).html(div_timer);
                            
                            }
                            
                            $(item).css('display', 'flex');
                            
                        }, 1000);

                    }else{
                        
                        $(item).remove();

                    }
                    
                });
                
            }

        },

        loadProdutosTimer: function(){

            if($('.listagem-produtos-timer-promocao').length > 0){
            
                $('.listagem-produtos-timer-promocao').each(function(k, item){

                    if($(item).attr('data-inicial').length > 0 && $(item).attr('data-final').length > 0){
                    
                        var data_final = new Date($(item).attr('data-final')+'T23:59:59').getTime();
                        
                        var x = setInterval(function() {
                        
                            var agora = new Date().getTime();
            
                            var t = data_final - agora; 

                            if (t < 0) { 
                                clearInterval(x); 
                                // $(item).html('Promo&ccedil;&atilde;o Expirada.'); 
                                $(item).remove(); 
                            }else{

                                var dias = Math.floor(t / (1000 * 60 * 60 * 24)); 
                                var horas = Math.floor((t%(1000 * 60 * 60 * 24))/(1000 * 60 * 60)); 
                                var minutos = Math.floor((t % (1000 * 60 * 60)) / (1000 * 60)); 
                                var segundos = Math.floor((t % (1000 * 60)) / 1000);
                
                                var div_timer = '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> '+dias+' <br /> <div class="tempo-desc">Dias</div> </div> </div> &nbsp : &nbsp;';
                                div_timer += '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> '+horas+' <br /> <div class="tempo-desc">Hrs</div> </div> </div> &nbsp : &nbsp;';
                                div_timer += '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> '+minutos+' <br /> <div class="tempo-desc">Min</div> </div> </div> &nbsp : &nbsp;';
                                div_timer += '<div class="timer-promocao-itens"> <div class="timer-promocao-item-tempo"> '+segundos+' <br /> <div class="tempo-desc">Seg</div> </div> </div>';
                                
                                $(item).html(div_timer);
                            
                            }
                            
                            $(item).css('display', 'flex');
                            
                        }, 1000);

                    }else{
                        
                        $(item).remove();

                    }
                    
                });
                
            }

        },

        /* Category and search pages */
        slideCatalog: function(){
            if($('.slide-catalog').length){

                new Swiper('.slide-catalog', {
                    slidesPerView : 1,
                    preloadImages : false,
                    lazy :{
                        loadPrevNext: true,
                    },
                    pagination: {
                        el                : '.slide-catalog .dots',
                        bulletClass       : 'dot',
                        bulletActiveClass : 'dot-active',
                        clickable         : true
                    }
                });

            }
        },

        sortMobile: function(){

            let options      = $();
            let selectedValue = $('#select_ordem').val();

            $('#select_ordem option').each(function(){
                options = options.add(
                    `<li ${ selectedValue === $(this).val() ? 'class="active"' : ''} data-option="${$(this).val()}">
                        ${$(this).text()}
                    </li>
                `);
            });

            $('.catalog-header .sort-mobile .sort-panel .sort-options').append(options);

            $('.catalog-header .sort-mobile .sort-panel .sort-options').on('click', 'li', function(){
                let option = $(this).data('option');
                $('#select_ordem').val(option).trigger('change');
            });

        },

        /* Product page */
        initProductGallery: function(){
            let zoomActive = $('.product-gallery').hasClass('zoom-true');

            let gallerySettings = {
                slidesPerView : 1,
                lazy :{
                    loadPrevNext: true,
                },
                on: {
                    init: function () {
                        if(!zoomActive) return;

                        if(this.slides.length === 1){
                            this.unsetGrabCursor();
                            this.allowTouchMove = false;
                        }

                        let wrapper = $('.product-wrapper .product-gallery').find(`.image[data-index="1"] .zoom`);

                        if(!wrapper.find('img:first').next().length){
                            wrapper.zoom({
                                touch : false,
                                url   : wrapper.find('img').attr('src')
                            });
                        }

                    },
                    slideChange: function () {
                        if(!zoomActive) return;
                        let index = this.activeIndex + 1;
                        let wrapper = $('.product-wrapper .product-gallery').find(`.image[data-index="${index}"] .zoom`);

                        if(!wrapper.find('img:first').next().length){
                            wrapper.zoom({
                                touch : false,
                                url   : wrapper.find('img').attr('src')
                            });
                        }

                    }
                }
            };


            if($('.product-wrapper .product-gallery .product-thumbs .swiper-slide').length){

                this.settings.productThumbs = new Swiper('.product-wrapper .product-gallery .product-thumbs .thumbs-list', {
                    slidesPerView: 4,
                    updateOnWindowResize: true,
                    centerInsufficientSlides: true,
                    watchSlidesProgress   : true,
                    watchSlidesVisibility : true,
                    navigation: {
                        nextEl: '.product-wrapper .product-gallery .product-thumbs .controls .next',
                        prevEl: '.product-wrapper .product-gallery .product-thumbs .controls .prev',
                    },
                    pagination: {
                        el                : '.product-wrapper .product-gallery .product-thumbs .thumbs-list .dots',
                        bulletClass       : 'dot',
                        bulletActiveClass : 'dot-active',
                        clickable         : true
                    },
                    lazy :{
                        loadPrevNext: true,
                    },
                    breakpoints:{
                        0: {
                            slidesPerView: 3,
                        },
                        575: {
                            slidesPerView: 4,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        1000: {
                            slidesPerView: 3,
                        },
                        1201: {
                            slidesPerView: 5,
                        }
                    },
                    on: {
                        init: function () {
                            $('.product-wrapper .product-gallery .product-thumbs').addClass('show');
                        }
                    }
                });

                gallerySettings.thumbs = {
                    autoScrollOffset     : 3,
                    multipleActiveThumbs : false,
                    swiper: this.settings.productThumbs
                };

            }

            this.settings.productGallery = new Swiper('.product-wrapper .product-gallery .product-images', gallerySettings);

        },

        recreateProductGallery: function(images){

            let productName = $('.product-wrapper .product-form .product-name').text();
            let htmlThumbs  = ``;
            let htmlImages  = ``;

            $.each(images, function (index, item){

                let slideIndex = index + 1;

                htmlImages += `
                    <div class="image swiper-slide ${ slideIndex === 1 ? 'active' : '' }" data-index="${slideIndex}">
                        <div class="zoom">
                            <img class="swiper-lazy" data-src="${item.https}" alt="${productName}">
                        </div>
                    </div>
                `;

                htmlThumbs +=
                    `<li class="swiper-slide ${ slideIndex === 1 ? 'active' : '' }" data-index="${slideIndex}">
                        <div class="thumb">
                            <img src="${item.thumbs[90].https}" alt="${productName}">
                        </div>
                    </li>
                `;

            });

            if(theme.settings.productThumbs){
                theme.settings.productThumbs.destroy();
            }

            if(theme.settings.productGallery){
                theme.settings.productGallery.destroy();
            }

            $('.product-wrapper .product-gallery .product-images .image').remove();
            $('.product-wrapper .product-gallery .product-thumbs .swiper-slide').remove();
            $('.product-wrapper .product-gallery .product-images .swiper-wrapper').html(htmlImages);

            if(images.length > 1){

                $('.product-wrapper .product-gallery .product-thumbs').addClass('show');
                $('.product-wrapper .product-gallery .product-thumbs .thumbs-list .swiper-wrapper').html(htmlThumbs);

            } else {
                $('.product-wrapper .product-gallery .product-thumbs').removeClass('show');
            }

            theme.initProductGallery();

        },

        toggleProductVideo: function(){

            let internal = this;

            $('.product-wrapper .product-box .product-video').on('click', function(){

                $('.modal-video').find('iframe').attr('data-src', $(this).data('url'));
                $('.modal-video').addClass('show');

                internal.initLazyload('.iframe-lazy');

            });

            $('.modal-video, .modal-video .close-icon').on('click', function(event){
                if(!$(event.target).hasClass('modal-info')){
                    setTimeout(function () {
                        $('.modal-video .video iframe').removeAttr('src').removeClass('loaded').removeAttr('data-was-processed data-ll-status');
                    },300);
                }
            });

        },

        goToProductReviews: function(){

            let internal = this;

            $('.product-wrapper .product-box .product-form .product-rating .total').on('click', function(){

                let target;
                let adjust;

                if($(window).width() < 768){
                    target = '.product-tabs .tabs-content .tab-link-mobile.comments-link-tab';
                    adjust = 60;
                } else {
                    target = '.product-tabs .tabs-nav .tab-link.comments-link-tab';
                    adjust = 120;
                }

                $(target).trigger('click');
                internal.scrollToElement(target, adjust);

            });

            setTimeout(() => {
                $("#form-comments .submit-review").on("click", function(e){

                    if(!$("#form-comments .stars .starn.star-on").length) {
                        var textError = 'Avalia&ccedil;&atilde;o do produto obrigat&oacute;ria, d&ecirc; sua avalia&ccedil;&atilde;o por favor';
                        $("#div_erro .blocoAlerta").text(textError).show();
                        setTimeout(() => {
                            $("#div_erro .blocoAlerta").hide();
                        }, 5000);
                    }

                });
            }, 3000);

        },

        getShippingRates: function(){

            let internal = this;
            var quantity = 1;

            $('.shipping-form').on('submit', function(event){

                event.preventDefault();

                let variant  = $('#form_comprar').find('input[type="hidden"][name="variacao"]');
                let url      = $('#shippingSimulatorButton').data('url');                
                let cep      = $('input', this).val().split('-');

                if (jQuery('#quantidade:visible').is(':visible')) {
                    quantity = jQuery('#quantidade:visible').val();
                }

                if(variant.length && variant.val() === ''){
                    $('.product-shipping .result').addClass('loaded').html(`<div class="error-message">Por favor, selecione as varia&ccedil;&otilde;es antes de calcular o frete.</div>`);
                    return;
                }

                variant = variant.val() || 0;

                url = url.replace('cep1=%s', `cep1=${cep[0]}`  )
                         .replace('cep2=%s', `cep2=${cep[1]}`  )
                         .replace('acao=%s', `acao=${variant}` )
                         .replace('dade=%s', `dade=${quantity}`);


                $('.product-shipping .result').removeClass('loaded').addClass('loading').html(internal.getLoader('Carregando fretes...'));

                /* Validate zip code first using viacep web service */
                $.ajax({
                    'url'      : `https://viacep.com.br/ws/${cep[0]+cep[1]}/json/`,
                    'method'   : 'get',
                    'dataType' : 'json',
                    'success'  : function (viacepResponse) {

                        if(viacepResponse.erro){

                            let message = 'Cep inv&aacute;lido. Verifique e tente novamente.'
                            $('.product-shipping .result').removeClass('loading').addClass('loaded').html(`<div class="error-message">${message}</div>`);

                            return;

                        }

                        $.ajax({
                            'url'    : url,
                            'method' : 'get',
                            'success' : function (response) {

                                if(response.includes('N&atilde;o foi poss&iacute;vel estimar o valor do frete')){

                                    let message = 'N&atilde;o foi poss&iacute;vel obter os pre&ccedil;os e prazos de entrega. Tente novamente mais tarte.'
                                    $('.product-shipping .result').removeClass('loading').addClass('loaded').html(`<div class="error-message">${message}</div>`);

                                    return;

                                }

                                let shippingRates = $(response.replace(/Prazo de entrega: /gi, ''));
                                let local = shippingRates.find('p .color').html().replace(/\s\s\\\s/g, '').replace(/ \\/g, ',');

                                shippingRates.find('table:first-child, p, table tr td:first-child').remove();
                                shippingRates.find('table, table th, table td').removeAttr('align class width border cellpadding cellspacing height colspan');

                                shippingRates.find('table').addClass('shipping-rates-table');

                                var frete = shippingRates.find('table th:first-child').text();
                                if (frete == 'Forma de Envio:'){
                                    shippingRates.find('table th:first-child').html('Frete');
                                }

                                var valor = shippingRates.find('table th:nth-child(2)').text();
                                if (valor == 'Valor:'){
                                    shippingRates.find('table th:nth-child(2)').html('Valor');
                                }

                                var prazo = shippingRates.find('table th:last-child').text();
                                if (prazo == 'Prazos e Observa&ccedil;&atilde;es:'){
                                    shippingRates.find('table th:last-child').html('Prazo');
                                }
                                shippingRates = shippingRates.children();

                                $('.product-shipping .result').removeClass('loading').addClass('loaded').html('').append(shippingRates);

                            },
                            'error' : function (request, status, error) {

                                console.error(`[Theme] Could not recover shipping rates. Error: ${error}`);

                                if(request.responseText !== ''){
                                    console.error(`[Theme] Error Details: ${request.responseText}`);
                                }

                                let message = 'N&atilde;o foi poss&iacute;vel obter os pre&ccedil;os e prazos de entrega. Tente novamente mais tarde.'
                                $('.product-shipping .result').removeClass('loading').addClass('loaded').html(`<div class="error-message">${message}</div>`);

                            }
                        });

                    },
                    'error': function (request, status, error) {

                        console.error(`[Theme] Could not validate cep. Error: ${error}`);
                        console.error(`[Theme] Error Details: ${request.responseJSON}`);

                        let message = 'N&atilde;o foi poss&iacute;vel obter os pre&ccedil;os e prazos de entrega. Tente novamente mais tarde.'
                        $('.product-shipping .result').removeClass('loading').addClass('loaded').html(`<div class="error-message">${message}</div>`);

                    }
                });

                return false;

            });

        },

        productBuyTogether: function(){

            let internal = this;

            $('.compreJunto form .fotosCompreJunto').append('<div class="plus color to">=</div>');

            $('.compreJunto .produto img').each(function(){

                let imagUrl = $(this).attr('src').replace('/90_', '/180_');
                let link    = $(this).parent().attr('href') || '';
                let name    = $(this).attr('alt');

                $(this).addClass('lazyload-buy-together').attr('src', '').attr('data-src', imagUrl);
                internal.initLazyload('.lazyload-buy-together');

                if(link !== ''){
                    $(this).unwrap();
                    $(this).parents('span').after(`<a class="product-name" href="${link}">${name}</a>`);
                } else {
                    $(this).parents('span').after(`<span class="product-name">${name}</span>`);
                }

            });

        },

        loadProductPaymentOptionsTab: function(){

            let productId     = $('#form_comprar').data('id');
            let price         = $('#preco_atual').val();
            let paymentTab    = $('.product-tabs .tabs-content .payment-tab');
            let previousPrice = paymentTab.attr('data-loaded-price');

            if(previousPrice !== price){

                $.ajax({
                    'url'     : `/mvc/store/product/payment_options?loja=${theme.settings.storeId}&IdProd=${productId}&preco=${price}`,
                    'method'  : 'get',
                    'success' : function (response){

                        let html = $(response);

                        html = html.find('#atualizaFormas').unwrap();
                        html = html.find('ul.Forma1').unwrap();

                        html.find('li').each(function () {
                            let image = $('img', this).remove();
                            $('a', this).prepend(image);
                        });

                        html.find('table br').remove();
                        html.find('table td:first-child').remove();

                        html.find('table').removeAttr('id class width cellpadding cellspacing border style');
                        html.find('table td, table th').removeAttr('class width style');
                        html.find('li').removeAttr('id style');
                        html.find('li a').removeAttr('id class name');
                        html.find('li a img').removeAttr('border');

                        html.removeClass().addClass('payment-options');
                        html.find('li').addClass('option');
                        html.find('li a').attr('href', 'javascript:void(0)');
                        html.find('table').wrap('<div class="option-details"></div>');
                        html.find('.option-details').css('display', 'none');

                        paymentTab.attr('data-loaded-price', price);
                        paymentTab.html('').append(html);

                    }
                });

            }

        },

        productTabsAction: function(){

            let internal = this;

            $('.tab-link-mobile[href*="AbaPersonalizada"]').each(function(){

                let target = $(this).attr('href').split('#')[1];
                target = $(`#${target}`);

                $(target).detach().insertAfter(this);

            });

            $('.product-tabs .tabs-content .tab[data-url]').each(function(){

                let tab = $(this);
                let url = tab.data('url');

                if(tab.hasClass('payment-tab')){

                    internal.loadProductPaymentOptionsTab();

                } else {
                    $.ajax({
                        'url'     : url,
                        'method'  : 'get',
                        'success' : function (response){
                            tab.html(response);
                        }
                    });
                }

            });

            $('.product-tabs .tabs-content .tab.payment-tab').on('click', '.option a', function (){

                let parent = $(this).parent();
                let table  = $(this).next();

                if (parent.hasClass('show')){
                    parent.removeClass('show');
                    table.slideUp();
                } else {
                    parent.addClass('show');
                    table.slideDown();
                }

            });

            $('.product-tabs .tabs-nav .tab-link').on('click', function (event) {

                let tabs = $(this).closest('.product-tabs');

                if(!$(this).hasClass('active')){

                    let target = $(this).attr('href').split('#')[1];
                    target = $(`#${target}`);

                    $('.tab-link', tabs).removeClass('active');
                    $(this).addClass('active');

                    $('.tabs-content .tab', tabs).fadeOut();

                    setTimeout(function (){
                        target.fadeIn();
                    }, 300);

                }

                event.preventDefault();
                event.stopPropagation();
                return false;

            });

            $('.product-tabs .tabs-content .tab-link-mobile').on('click', function (event){

                let target = $(this).attr('href').split('#')[1];
                target = $(`#${target}`);

                if($(this).hasClass('active')){

                    $(this).removeClass('active');
                    target.removeClass('active').slideUp();

                } else {

                    $('.product-tabs .tabs-content .tab-link-mobile').removeClass('active');
                    $('.product-tabs .tabs-content .tab').removeClass('active').slideUp();

                    $(this).addClass('active');
                    target.addClass('active').slideDown();

                }

                event.preventDefault();
                event.stopPropagation();
                return false;

            });

            internal.productTabActionsOnResize();

            $(window).on('resize', function () {
                internal.productTabActionsOnResize();
            });

        },

        productTabActionsOnResize: function(){
            if($('.product-tabs .tabs-nav li').length){

                if($(window).width() < 768 && $('.product-tabs .tabs-nav .tab-link.active').length > 0){

                    $('.product-tabs .tabs-nav .tab-link').removeClass('active');
                    $('.product-tabs .tabs-content .tab-link-mobile').removeClass('active');
                    $('.product-tabs .tabs-content .tab').removeClass('active').slideUp();

                } else if($(window).width() >= 768 && $('.product-tabs .tabs-nav .tab-link.active').length == 0) {

                    let firstLink = $('.product-tabs .tabs-nav .tab-link').first();
                    let target    = firstLink.attr('href').split('#')[1];

                    $('.product-tabs .tabs-content .tab-link-mobile').removeClass('active');
                    firstLink.addClass('active');

                    $(`#${target}`).show();

                }

            }
        },

        productReviews: function(){

            let commentsBlock = $(`<div class="product-comments">${window.commentsBlock}</div>`);

            commentsBlock.find('.hreview-comentarios + .tray-hide').remove();

            $.ajax({
                url: '/mvc/store/greeting',
                method: 'get',
                dataType: 'json',
                success: function(response){

                    if(!Array.isArray(response.data)){

                        commentsBlock.find('#comentario_cliente form.tray-hide').removeClass("tray-hide");

                        commentsBlock.find('#form-comments #nome_coment').val(response.data.name);
                        commentsBlock.find('#form-comments #email_coment').val(response.data.email);

                        commentsBlock.find('#form-comments [name="ProductComment[customer_id]"]').val(response.data.id);


                    } else {

                        commentsBlock.find('#comentario_cliente a.tray-hide').removeClass("tray-hide");
                    }

                    $('#tray-comment-block').before(commentsBlock);

                    $('#form-comments #bt-submit-comments').before('<button type="submit" class="submit-review">Enviar</button>').remove();

                    $('.ranking .rating').each(function() {

                        let review = Number($(this).attr('class').replace(/[^0-9]/g,''));

                        for (i = 1; i <= 5; i++){
                            if(i <= review){
                                $(this).append('<div class="icon active"></div>');
                            } else {
                                $(this).append('<div class="icon"></div>');
                            }
                        }

                    });

                    $('#tray-comment-block').remove();

                    theme.chooseProductRating();
                    theme.sendProductReview();

                }
            })
        },

        chooseProductRating: function() {
            $('#form-comments .rateBlock .starn').on('click', function(){

                let message = $(this).data('message');
                let rating = $(this).data('id');

                $(this).parent().find('#rate').html(message);
                $(this).closest('form').find('#nota_comentario').val(rating);

                $(this).parent().find('.starn').removeClass('star-on');

                $(this).prevAll().addClass('star-on');

                $(this).addClass('star-on');

            });
        },

        sendProductReview: function() {
            $('#form-comments').on('submit', function(event){

                let form = $(this);

                $.ajax({
                    url: form.attr('action'),
                    method: 'post',
                    dataType: 'json',
                    data: form.serialize(),
                    success: function(response) {

                        form.closest('.product-comments').find('.blocoAlerta').hide();
                        form.closest('.product-comments').find('.blocoSucesso').show();

                        setTimeout(function(){

                            form.closest('.product-comments').find('.blocoSucesso').hide();
                            $('#form-comments #mensagem_coment').val('');

                            form.find('#nota_comentario').val('');
                            form.find('#rate').html('');

                            form.find('.starn').removeClass('star-on');

                        }, 8000);
                    },
                    error: function(response){

                        form.closest('.product-comments').find('.blocoSucesso').hide();
                        form.closest('.product-comments').find('.blocoAlerta').html(response.responseText).show();
                    }

                })

                event.preventDefault();
            })
        },

        productRelatedCarousel: function(){

            $('.section-product-related .product').on('mouseenter', function() {
                $('.showcase').addClass('z-index');
            });

            $('.section-product-related product').on('mouseleave', function() {
                $('.showcase').removeClass('z-index');
            });

            new Swiper('.section-product-related .swiper-container', {
                slidesPerView : 4,
                preloadImages : false,
                loop          : false,
                lazy :{
                    loadPrevNext: true,
                },
                navigation: {
                    nextEl: '.section-product-related .next',
                    prevEl: '.section-product-related .prev',
                },
                pagination: {
                    el                : '.section-product-related .dots',
                    bulletClass       : 'dot',
                    bulletActiveClass : 'dot-active',
                    clickable         : true
                },
                breakpoints: {
                    0: {
                        slidesPerView: 2
                    },
                    620: {
                        slidesPerView: 3
                    },
                    1200: {
                        slidesPerView: 4
                    },
                }
            });

        },

        organizeProductHistory: function(){

            let target = $('.products-history .container').get(0);

            if(!target){
                return;
            }

            let observer = new MutationObserver(function(mutationsList, observer){
                $.each(mutationsList, function(){
                    if(this.type == "childList" && $(this.target).prop('id') == "produtos"){

                        $('.products-history .container img[src*="sobconsulta"]').after('<div class="botao-commerce">Sob consulta</div>');

                        setTimeout(function () {
                            $('.products-history .history-loader').removeClass('show');
                        }, 200);

                        return false;

                    }
                });
            });

            observer.observe(target, { childList: true, subtree: true });

            $('.products-history').on('click', '#linksPag a', function (){
                $('.products-history #produtos').html('');
                $('.products-history .history-loader').addClass('show');
            });

        },

        loadProductVariantImage : function(id){
            $.ajax({
                url    : `/web_api/variants/${id}`,
                method : 'get',
                success: function (response){

                    let images = response.Variant.VariantImage;

                    if(images.length){
                        theme.recreateProductGallery(images);
                    }

                },
                error: function (request, status, error) {
                    console.log(`[Theme] An error occurred while retrieving product variant image. Details: ${error}`);
                }
            });
        },

        detectProductVariantChanges: function(){

            let internal = this;

            $('.product-variants').on('click', '.lista_cor_variacao li[data-id]', function(){
                internal.loadProductVariantImage($(this).data('id'));
            });

            $('.product-variants').on('click', '.lista-radios-input', function(){
                internal.loadProductVariantImage($(this).find('input').val());
            });

            $('.product-variants').on('change', 'select', function(){
                internal.loadProductVariantImage($(this).val());
            });

        },

        /* Store reviews page */
        organizeStoreReviewsPage: function(){

            if($('.page-content .container .btns-paginator').length){
                $('.page-content .container .btns-paginator').parent().addClass('store-review-paginator');
            }

            $('.page-content .container').append('<div class="botao-commerce show-modal-store-review" data-toggle="modal-theme" data-target=".modal-store-reviews">Deixe seu depoimento</div>');
            $('#depoimento #aviso_depoimento').after('<button type="button" class="botao-commerce send-store-review">Enviar</button>');

            $('.page-content h2:first').appendTo('.modal-store-reviews .modal-info');
            $('#depoimento').appendTo('.modal-store-reviews .modal-info');

            $('#comentario_cliente').remove();
            $('.modal-store-reviews #depoimento a').remove();

            $('.page-depoimentos .page-content').addClass('show');
            $('.page-depoimentos').addClass('show-menu');

        },

        validateStoreReviewForm: function(){

            $('.modal-store-reviews #depoimento').validate({
                rules: {
                    nome_depoimento :{
                        required: true
                    },
                    email_depoimento :{
                        required: true,
                        email: true
                    },
                    msg_depoimento: {
                        required: true
                    },
                    input_captcha: {
                        required: true
                    }
                },
                messages: {
                    nome_depoimento :{
                        required: "Por favor, informe seu nome completo",
                    },
                    email_depoimento:{
                        required : "Por favor, informe seu e-mail",
                        email    : "Por favor, preencha com um e-mail v&aacute;lido",
                    },
                    msg_depoimento: {
                        required: "Por favor, escreva uma mensagem no seu depoimento",
                    },
                    input_captcha: {
                        required: "Por favor, preencha com o c&oacute;digo da imagem de verifica&ccedil;&atilde;o"
                    }
                },
                errorElement : 'span',
                errorClass   : 'error-block',
                errorPlacement: function(error, element){

                    if(element.prop('type') === 'radio'){
                        error.insertAfter(element.parent('.nota_dep'));
                    }

                    else if(element.is('textarea')){
                        error.insertAfter(element.parent().find('h5'));
                    }

                    else {
                        error.insertAfter(element);
                    }
                }
            } );

            $('.modal-store-reviews #depoimento .send-store-review').on('click', function() {

                let form = $('.modal-store-reviews #depoimento');
                let button = $(this);

                if (form.valid()) {

                    button.html('Enviando...').attr('disabled', true);
                    enviaDepoimentoLoja();

                }

            });

            /* Create observer to detect Tray return */

            let target = $('#aviso_depoimento').get(0);
            let config = { attributes: true };

            let observerReviewMessage = new MutationObserver(function(mutationsList, observer){
                $('.depoimentos-modal #depoimento .send-store-review').html('Enviar').removeAttr('disabled');
            });

            observerReviewMessage.observe(target, config);

        },

        /* News page */
        organizeNewsPage: function(){

            if(!window.location.href.includes('busca_noticias')){
                $('#listagemCategorias').parent().before('<h1>Not&iacute;cias</h1>')
            }
            $('.noticias').find('li').wrapInner('<div class="box-noticia"></div>');
            
            $('.page-busca_noticias .box-noticia').each(function(){
                let link = $(this).find('#noticia_imagem a').attr('href');
                $(this).find('p').after(`<a href="${link}" class="button-show">Ver mais</a>`);
            });

            $('.page-busca_noticias .page-content').addClass('show');
            $('.page-busca_noticias').addClass('show-menu');

        },

        /* Contact page */
        organizeContactPage: function(){

            $('.page-contact .page-content > .container').prepend(`
                <h1>Fale conosco</h1>
                <p class="description">Precisa falar com a gente? Utilize uma das op&ccedil;&otilde;es abaixo para entrar em contato conosco.</p>
                <div class="cols">
                    <div class="box-form">                        
                    </div>
                    <div class="info-form"></div>
                </div>
            `);

            $($('.page-content .container3').eq(1)).appendTo('.info-form');
            $($('.page-content .container3 .container2 .container2').eq(0)).appendTo('.box-form');

            if($('.info-form h3:contains(Empresa)').length){
                $('.info-form h3:contains(Empresa)').parent().insertBefore($('.info-form h3:contains(Endere)').parent());
            }

            $('.info-form h3:contains(Endere)').parent().after($('.map-iframe'));
            $('.page-contact form img.image').after('<div class="flex justify-end"><span class="botao-commerce flex align-center justify-center">Enviar</span></div>').remove();
            $('.page-contact #telefone_contato').removeAttr('onkeypress maxlength').addClass('phone-mask');


            if($('.page-contact .contato-telefones .block:nth-child(1)').length){

                let phoneNumberFormatted = $('.page-contact .contato-telefones .block:nth-child(1)').text();
                let phoneNumber = phoneNumberFormatted.replace(/\D/g, '');

                $('.page-contact .contato-telefones .block:nth-child(1)').html(`<a href="tel:${phoneNumber}" title="Ligue para n&oacute;s">${phoneNumberFormatted}</a>`);

            }

            if($('.page-contact .contato-telefones .block:nth-child(2)').length){

                let phoneNumberFormatted = $('.page-contact .contato-telefones .block:nth-child(2)').text();
                let phoneNumber = phoneNumberFormatted.replace(/\D/g, '');

                $('.page-contact .contato-telefones .block:nth-child(2)').html(`<a target="_blank" rel="noopener noreferrer" href="https://api.whatsapp.com/send?l=pt&phone=55${phoneNumber}" title="Fale conosco no WhatsApp">${phoneNumberFormatted}</a>`);

            }

            $('.page-contact .page-content').addClass('active');

        },

        /* Gifts page */
        gifts: function(){
            $('#form_presentes input[type="image"]').prev().html('<div class="botao-commerce">Continuar Comprando</div>');
            $('#form_presentes input[type="image"]').wrap('<div class="relative-button"></div>').after('<button class="botao-commerce">Avan&ccedil;ar</button>').remove();
        },

        /* Newsletter page */
        organizeNewsletterPage: function(){

            if($('.page-newsletter .formulario-newsletter').length){

                $('.page-newsletter .formulario-newsletter .box-captcha input, .page-newsletter .formulario-newsletter .box-captcha-newsletter input').attr('placeholder', 'Digite o c&oacute;digo ao lado').trigger('focus');
                $('.formulario-newsletter .newsletterBTimg').html('Enviar').removeClass().addClass('botao-commerce');

            } else {

                $('.page-newsletter .page-content').addClass('success-message-newsletter');
                $('.page-newsletter .page-content.success-message-newsletter .board p:first-child a').addClass('botao-commerce').html('Voltar para p&aacute;gina inicial');

            }

            setTimeout(function () {
                $('.page-newsletter .page-content').addClass('show');
            }, 200);

        },
        /* To Action in ajax.html */ 
        updateCartTotal: function() {
            $('[data-cart="amount"]').text($('.cart-preview-item').length);
        },

        opcoesFlutuantes: function(){

            $(window).on('scroll', function(){

                var tamanho_tela_inicial = $(window).height();
                var distancia_scroll = $(window).scrollTop();

                if(distancia_scroll > tamanho_tela_inicial){
                    $('.voltar-topo').css('display', 'flex');
                }else{
                    $('.voltar-topo').css('display', 'none');
                }

            });

            $(document).on('click', '.voltar-topo', function(){

                $("html, body").animate(
					{
						scrollTop: 0,
					},
					1500,
					"easeInOutExpo"
				);

            });

        },

        lgpd: function()
        {

            var ldweb_lgpd = localStorage.getItem('box-lgpd');
            var alerta_implantacao = localStorage.getItem('box-alerta-implantacao');

            if(!ldweb_lgpd){
                setTimeout(function(){
                    $('.box-lgpd').slideToggle();
                }, 2500);
            }

            if(!alerta_implantacao){
                $('body > div:nth-child(3) > div.box-alerts').slideToggle();
            }

            $(document).on('click', 'body > div:nth-child(3) > div.box-alerts > label', function(){
                localStorage.setItem('box-alerta-implantacao', true);
                $('body > div:nth-child(3) > div.box-alerts').hide();
            });

            $(document).on('click', '.aceitar-lgpd', function(){
                localStorage.setItem('box-lgpd', true);
                $('.box-lgpd').hide();
            });

        },

        categoriaListagem: function(){

            $(document).on('click', '.box-filtro-lista-item', function(){

                $('.box-filtro-lista-item').removeClass('active');
                $(this).addClass('active');
                var class_list = $(this).attr('data-tipo');

                $('.catalog-content > div > ul.list-product').removeClass('produtos-lista');
                $('.catalog-content > div > ul.list-product').addClass(class_list);

            });

        }

    };

    $(function(){
        theme.resets();
        theme.recoveryStoreId();
        theme.scrollHeader();
        theme.opcoesFlutuantes();
        theme.lgpd();
        theme.categoriaListagem();

        setTimeout(function(){
            theme.processRteElements();
            theme.loadThemeVersion();
            theme.initLazyload();
            theme.mainMenu();
            theme.mainMenuMobile();
            theme.initMasks();
            theme.toggleModalTheme();
            theme.overlay();
            theme.loadProdutosTimer();
        }, 20);
      
        if($('html').hasClass('page-home')){

            setTimeout(function(){
                theme.bannerHome();
                theme.bannerMini();
                theme.loadMarcas();
                theme.loadCategorias();
                theme.bannerTarjaSwiper();
                theme.loadNews();
                theme.loadShowCase();
                theme.comentarios();
            }, 40);

            theme.storeReviewsIndex();

            if($('.box-loja-manutencao').length > 0){
                theme.loadPaginaManutencaoTimer();
            }

        }

        else if($('html').hasClass('page-newsletter')){
            theme.organizeNewsletterPage();
        }

        else if($('html').hasClass('page-catalog') || $('html').hasClass('page-search')){
            theme.slideCatalog();
            theme.sortMobile();
        }

        else if($('html').hasClass('page-product')){
            theme.initProductGallery();
            theme.toggleProductVideo();
            theme.detectProductVariantChanges();
            theme.goToProductReviews();
            theme.getShippingRates();
            theme.productBuyTogether();
            theme.productTabsAction();
            theme.productReviews();
            theme.productRelatedCarousel();
            theme.organizeProductHistory();
            theme.loadPaginaProdutoTimer();
        }

        else if ($('html').hasClass('page-busca_noticias')){
            theme.organizeNewsPage();
            theme.generateBreadcrumb('news-page-listing');
        }

        else if ($('html').hasClass('page-noticia')){
            theme.generateBreadcrumb('news-page');
        }

        else if ($('html').hasClass('page-depoimentos')){
            theme.organizeStoreReviewsPage();
            theme.validateStoreReviewForm();
        }

        else if($('html').hasClass('page-contact')){
            theme.organizeContactPage();
        }

        else if($('html').hasClass('page-finalizar_presentes')){
            theme.gifts();
        }

    });

    /* Formulario de Variacoes na Listagem */
    $('.select-cor').each(function(){
                    
        if($(this).find(' > option').length == 0){ 
            $(this).parents('.config-variacoes-compra').find(' > .select-tamanho').show();
            $(this).parents('.config-variacoes-compra').find(' > .select-tamanho option').show();
            $(this).parents('.config-variacoes-compra').find(' > .select-tamanho option:first').attr('selected', true);
        }
        
    });

    $('.numeric').keyup(function() {
        $(this).val(this.value.replace(/\D/g, ''));
    });
        
    $('.paleta-cores .paleta-cores-item').on("click", function(){
        
        $('.paleta-cores .paleta-cores-item').each(function(){
            $(this).removeClass('selecionada'); 
        });

        $(this).addClass('selecionada');
        
        $('.config-variacoes-compra .select-tamanho.ativo option').each(function(){
            $(this).removeClass('ativo');
        });
        $('.config-variacoes-compra .select-tamanho').each(function(){
            $(this).removeClass('ativo');
        });
        $('.config-variacoes-compra .select-cor').each(function(){
            $(this).removeClass('ativo');
        });

        var titulo = $(this).find(' > img').attr('title');

        if($(this).parents('.config-variacoes-compra').find(' > .select-tamanho').length == 0){

            var variacao = $(this).attr('id');
            var estoque = $(this).attr('estoque');
            
            $(this).parents('.config-variacoes-compra').find(' > input[name=variacao]').val(variacao);
            $(this).parents('.config-variacoes-compra').find(' > input[name=estoque]').val(estoque);

        }else{
    
            $(this).parents('.config-variacoes-compra').find(' > .select-tamanho').addClass('ativo');
            $(this).parents('.config-variacoes-compra').find(' > .select-cor').addClass('ativo');
            
            $(this).parents('.config-variacoes-compra').find(' > .select-tamanho.ativo option:first').attr('selected', true);
            
            var id = [];
            
            $('.config-variacoes-compra .select-cor.ativo option').each(function(k){
                if($(this).attr('title') == titulo){
                    id[k] = $(this).val();
                }
            });

            for(var key in id){
            
                $('.config-variacoes-compra .select-tamanho.ativo option').each(function(){
                    if($(this).val() == id[key]){
                        $(this).addClass('ativo');
                    }
                });
            }
            
            var id_imagem = $(this).attr('id');

            $('.config-variacoes-compra .select-cor.ativo option').each(function(){
                if(id_imagem == $(this).val()){
                    var url = $(this).attr('data-original');
                    
                    if($(this).parents('.product-box').find(' > a .product-image .img-prod-2').length > 0){
                        $(this).parents('.product-box').find(' > a .product-image .img-prod-2').attr('src', url);
                    }else{
                        $(this).parents('.product-box').find(' > a .product-image .img-prod-1').attr('src', url);
                    }
                    
                }
            });
            
            $('.select-tamanho.ativo').on("change", function(){
                $(this).find(' > option:first').attr('selected', false); 
            });

        }
        
    }); 
    
    $('.select-tamanho').on("change", function(){

        var variacao = $(this).val();
        var estoque = $(this).find('option:selected').attr('estoque');
        
        $(this).parents('.config-variacoes-compra').find(' > input[name=variacao]').val(variacao);
        $(this).parents('.config-variacoes-compra').find(' > input[name=estoque]').val(estoque);
    });
    
    $(document).on("click", '.btn-comprar-listagem', function(){

        var btn_comprar_listagem = $(this);
        var qtde_carrinho = parseInt($('.cart-quantity').html()) || 0; 
        var action = $(this).parents('.config-variacoes-compra').find('input[name=url-add-card]').val();
        var product_id = $(this).parents('.config-variacoes-compra').find('input[name=product_id]').val();
        var variacao = $(this).parents('.config-variacoes-compra').find('input[name=variacao]').val() || '';
        var quantidade = parseInt($(this).parents('.config-variacoes-compra').find('input[name=quantidade]').val());
        var estoque = $(this).parents('.config-variacoes-compra').find('input[name=estoque]').val();
        
        if($(this).parents('.config-variacoes-compra').find('input[name=variacao]').length > 0){
            if(variacao == ''){
                $(this).parents('.config-variacoes-compra').find(' > .alerta-variacao').show();
                setTimeout(function(){
                    $('.alerta-variacao').hide();
                }, 3000);
                return false;
            }
        }

        if(quantidade == 0 || quantidade.length == 0 || quantidade == ''){
            return false;
        }
        
        if(quantidade > estoque){

            $(this).parents('.config-variacoes-compra').find(' > .alerta-estoque').show();
            $(this).parents('.config-variacoes-compra').find(' > .alerta-estoque').html('Estoque insuficiente.');
            
            setTimeout(function(){
                $('.alerta-estoque').hide();
            }, 3000);

            return false;
            
        }

        var btn_text = $(btn_comprar_listagem).html();

        $.ajax({
            type: "post",
            url: action,
            data: {
                product_id,
                variacao,
                quantidade
            },
            beforeSend: function(){
                $(btn_comprar_listagem).html('<em>Adicionando...</em>');
                $(btn_comprar_listagem).prop('disabled', true);
            }
            
        }).done(function(data){

            $(btn_comprar_listagem).prop('disabled', false);
            $(btn_comprar_listagem).html(btn_text);
            
            var total_carrinho = parseInt(qtde_carrinho) + parseInt(quantidade);
            
            $('.cart-quantity').html(total_carrinho);

            $(btn_comprar_listagem).parents('.config-variacoes-compra').find('.acao-compra').slideToggle();
            $(btn_comprar_listagem).parents('.config-variacoes-compra').find('.alerta-adicionado').html('Produto Adicionado').slideToggle();
            
            setTimeout(function(){
                $(btn_comprar_listagem).parents('.config-variacoes-compra').find('.alerta-adicionado').html('').slideToggle();
            }, 3000);

            setTimeout(function(){
                $(btn_comprar_listagem).parents('.config-variacoes-compra').find('.acao-compra').slideToggle();
            }, 4000);

        });
        
    });

    $(document).on('click', '#form_comprar ul.brinde_lista a' , () => {
        $('#modal-form > div').addClass('fix-modal-brinde');
    });

    /* ----------------------------- Carrinho Lateral ----------------------------- */

    $(document).on('click', '.catalogo-carrinho', function(e){

        e.preventDefault();

        $('.carrinho-lateral').addClass('active');

        carrinho_load();

    });

    $(document).on('click', '.carrinho-lateral-fechar, .carrinho-lateral-continuar-comprando', function(){

        $('.carrinho-lateral').removeClass('active');

    });

    $(document).on('click', '.catalogo-adicionar', function(){

        var id = $(this).data('id');
        var id_desc = $(this).data('id');
        var nome = $(this).data('nome');
        var img = $(this).data('img');

        if($('.catalogo-variacoes.product-variants').length > 0){

            var produto_variacao_id = "";
            var produto_variacao = "";

            $('.catalogo-variacoes.product-variants #cor_nome').each(function(k, item){

                var var_desc = $(item).text().trim();
                
                if(var_desc.length > 0){
                    var_desc = var_desc.replace("(", "").replace(")", "").trim();

                    produto_variacao += (produto_variacao == "") ? var_desc : " - "+var_desc;
                    produto_variacao_id += var_desc;
                }

            });

            if(produto_variacao.length > 0){
                id += produto_variacao_id;
                nome = nome+" ("+produto_variacao+")";
            }

        }

        atualizar_catalogo(id, id_desc, nome, img, 1);

        $('.carrinho-lateral').addClass('active');

    });

    $(document).on('change', '.ldweb-carrinho-quantidade-input', function(){

        var produto_id = $(this).attr('data-id');
        var qtde = $(this).val();

        atualizar_catalogo_quantidade(produto_id, qtde);

    });

    $(document).on('click', '.ldweb-carrinho-quantidade-button.menus', function () {

        var produto_id = $(this).attr('data-id');

        var qtde = parseInt($('.ldweb-carrinho-quantidade-input-'+produto_id).val()) - 1;

        if(qtde <= 0){
            qtde = 1;
        }

        atualizar_catalogo_quantidade(produto_id, qtde);

    });

    $(document).on('click', '.ldweb-carrinho-quantidade-button.mais', function () {

        var produto_id = $(this).attr('data-id');
        var qtde = parseInt($('.ldweb-carrinho-quantidade-input-'+produto_id).val()) + 1;

        atualizar_catalogo_quantidade(produto_id, qtde);

    });

    function atualizar_catalogo_quantidade(produto_id, qtde)
    {

        if(parseInt(qtde) <= 0 || qtde == '' || qtde.length == 0){
            
            $(this).focus();

        }else{

            var ldweb_produtos_catalogo = localStorage.getItem('ldweb_produtos_catalogo') || [];

            ldweb_produtos_catalogo = JSON.parse(ldweb_produtos_catalogo);

            $(ldweb_produtos_catalogo).each(function (k, item) {
                if(item[0] == produto_id){
                    ldweb_produtos_catalogo[k][3] = qtde;
                }
            });

            localStorage.setItem('ldweb_produtos_catalogo', JSON.stringify(ldweb_produtos_catalogo));

        }

        carrinho_load_listagem();

    }

    function atualizar_catalogo(produto_id, produto_id_desc, produto_nome, produto_imagem, produto_quantidade){

        var ldweb_produtos_catalogo = localStorage.getItem('ldweb_produtos_catalogo') || [];

        if(ldweb_produtos_catalogo.length == 0){
            ldweb_produtos_catalogo.push([produto_id, produto_nome, produto_imagem, produto_quantidade]);
        }else{

            ldweb_produtos_catalogo = JSON.parse(ldweb_produtos_catalogo);
            var produto_existe = false;

            $(ldweb_produtos_catalogo).each(function (k, item) {
                
                if(item[0] == produto_id){

                    ldweb_produtos_catalogo[k][3] =+ ldweb_produtos_catalogo[k][3] + 1;
                    produto_existe = true;

                    return false;

                }

            });

            if(produto_existe == false){
                ldweb_produtos_catalogo.push([produto_id, produto_nome, produto_imagem, produto_quantidade, produto_id_desc]);
            }
        
        }

        localStorage.setItem('ldweb_produtos_catalogo', JSON.stringify(ldweb_produtos_catalogo));

        carrinho_load_listagem();

    }

    function carrinho_load_listagem(){

        var ldweb_produtos_catalogo = (localStorage.getItem('ldweb_produtos_catalogo')) ? JSON.parse(localStorage.getItem('ldweb_produtos_catalogo')) : [];
    
        if(ldweb_produtos_catalogo.length > 0){
    
            var qtde_produtos = ldweb_produtos_catalogo.length;
            var qtde_itens = 0;
    
            var carrinho_load_div = "";
    
            $(ldweb_produtos_catalogo).each(function(k, item){
    
                var produto_item_imagem = "<img src='"+item[2]+"' alt='"+item[1]+"'>";
    
                carrinho_load_div += `
                    <div class="ldweb-carrinho-item box-cart-product-${item[0]}" data-indexp='${item[0]}'>
                        
                        <div class="ldweb-carrinho-item-imagem produto-carrinho-action">
                            `+produto_item_imagem+`
                        </div>
                            <p>
                                <strong>C&oacute;d: `+item[4]+` - `+ produto_perfil_name_format(item[1]) +`</strong>
                            </p>
                            <div class='ldweb-carrinho-quantidade'>

                                Quantidade:  

                                <div class="ldweb-carrinho-quantidade-grupo">
                                    
                                    <button type='button' class='ldweb-carrinho-quantidade-button menus' data-id='`+item[0]+`'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash-lg" viewBox="0 0 16 16">
                                            <path fill-rule="evenodd" d="M2 8a.5.5 0 0 1 .5-.5h11a.5.5 0 0 1 0 1h-11A.5.5 0 0 1 2 8Z"/>
                                        </svg>
                                    </button>

                                    <input type='number'class='ldweb-carrinho-quantidade-input ldweb-carrinho-quantidade-input-`+item[0]+`' value='`+ item[3] +`' data-id='`+item[0]+`' maxlength='3'>
                                    
                                    <button type='button' class='ldweb-carrinho-quantidade-button mais' data-id='`+item[0]+`'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus-lg" viewBox="0 0 16 16">
                                            <path fill-rule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2Z"/>
                                        </svg>
                                    </button>

                                </div>

                            </div>
                        </div>
                        <div class='ldweb-carrinho-remover-item' data-id='`+item[0]+`'>
                            <svg xmlns="http://www.w3.org/2000/svg" style="margin-bottom: -2px;" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16">
                                <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5ZM11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H2.506a.58.58 0 0 0-.01 0H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1h-.995a.59.59 0 0 0-.01 0H11Zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5h9.916Zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47ZM8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5Z"/>
                            </svg>
                        </div>
                    </div>
                `;

                qtde_itens += item[3];
    
            });
    
            $('.carrinho-lateral-corpo').html(carrinho_load_div);

            // const cart_produtos = $('.ldweb-carrinho-item');
    
            // var arr_cart_produtos = cart_produtos.sort((a, b) => {
            //                     var x = $(a).data('indexp');
            //                     var y = $(b).data('indexp');
            //                     return ((x > y) ? 1 : ((x < y) ? -1 : 0));
            //                 });
            
            // $('.carrinho-lateral-corpo').html(arr_cart_produtos);

            $('.cart .cart-quantity').html(qtde_produtos);
            $('.carrinho-lateral-total-produtos strong').text(qtde_produtos);
            $('.carrinho-lateral-total-itens strong').text(qtde_itens);
    
        }else{
    
            if($('.carrinho-lateral-corpo').length > 0){
                $('.carrinho-lateral-corpo').html('<p>Sem produtos</p>');
            }else{
                $('.carrinho-ajax').html('<p>Sem produtos</p>');
            }

            $('.cart .cart-quantity').html('0');
            $('.carrinho-lateral-total-produtos strong').text('0');
            $('.carrinho-lateral-total-itens strong').text('0');
    
        }

        var catalogo_contato_nome = localStorage.getItem('ldweb_catalogo_contato_nome') || '';
        var catalogo_contato_email = localStorage.getItem('ldweb_catalogo_contato_email') || '';
        var catalogo_contato_cnpj = localStorage.getItem('ldweb_catalogo_contato_cnpj') || '';
        var catalogo_contato_cpf = localStorage.getItem('ldweb_catalogo_contato_cpf') || '';

        $('.carrinho-lateral-contato-nome').val(catalogo_contato_nome);
        $('.carrinho-lateral-contato-email').val(catalogo_contato_email);
        $('.carrinho-lateral-contato-cnpj').val(catalogo_contato_cnpj);
        $('.carrinho-lateral-contato-cpf').val(catalogo_contato_cpf);
    
    }
    
    function produto_perfil_name_format(nome = ""){
    
        nome = nome.toString().replaceAll("<br />" , " - ");
        return nome.toString().replaceAll("<br>" , " - ");
    
    }
    
    function carrinho_load(){

        var ldweb_produtos_catalogo = (localStorage.getItem('ldweb_produtos_catalogo')) ? JSON.parse(localStorage.getItem('ldweb_produtos_catalogo')) : [];
    
        if(ldweb_produtos_catalogo !== false){
    
            carrinho_load_listagem();
    
        }else{
    
            $('.carrinho-lateral-corpo').html('<p>Sem produtos</p>');
            $('.cart .cart-quantity').html('0');
    
        }
    
        return;
    }
    
    $(document).on('click', '.ldweb-carrinho-remover-item', function(){
        
        var produto_id = $(this).data('id');

        var ldweb_produtos_catalogo = localStorage.getItem('ldweb_produtos_catalogo') || [];

        if(ldweb_produtos_catalogo.length == 0){
            return false;
        }else{

            ldweb_produtos_catalogo = JSON.parse(ldweb_produtos_catalogo);

            $(ldweb_produtos_catalogo).each(function (k, item) {
                
                if(item[0] == produto_id){

                    ldweb_produtos_catalogo.splice(k, 1);

                    return false;

                }

            });
        
        }

        localStorage.setItem('ldweb_produtos_catalogo', JSON.stringify(ldweb_produtos_catalogo));
    
        carrinho_load_listagem();    
    
    });

    $(document).on('click', '.carrinho-lateral-finalizar-compra', function(){

        var contato_nome = $('.carrinho-lateral-contato-nome').val();
        var contato_email = $('.carrinho-lateral-contato-email').val() || '';
        var contato_cnpj = $('.carrinho-lateral-contato-cnpj').val() || '';
        var contato_cpf = $('.carrinho-lateral-contato-cpf').val() || '';

        var contato_cnpj_Obr = $('input[name="carrinho-lateral-contato-cnpj-Obr"]').val();
        var contato_cpf_obr = $('input[name="carrinho-lateral-contato-cpf-Obr"]').val();
        
        if(contato_nome == '' || contato_nome.length == 0){
            $('.carrinho-lateral-contato-nome').focus();
            $('.carrinho-lateral-contato-item.validacao').fadeIn().html('Por favor, insira seu Nome.');
            return;
        }

        if(contato_email.length == 0){
            $('.carrinho-lateral-contato-email').focus();
            $('.carrinho-lateral-contato-item.validacao').fadeIn().html('Por favor, insira seu E-mail');
            return;
        }

        if(contato_cnpj.length <= 16 && contato_cnpj_Obr == '1'){
            $('.carrinho-lateral-contato-cnpj').focus();
            $('.carrinho-lateral-contato-item.validacao').fadeIn().html('Por favor, insira o CNPJ');
            return;
        }

        if(contato_cpf.length <= 10 && contato_cpf_obr == '1'){
            $('.carrinho-lateral-contato-cpf').focus();
            $('.carrinho-lateral-contato-item.validacao').fadeIn().html('Por favor, insira o CPF');
            return;
        }

        $('.carrinho-lateral-contato-item.validacao').fadeOut();

        var wp_catalogo_texto = `*`+catalogo_titulo+`* \nNome: *`+contato_nome+`* \n`;

        if(contato_email != ''){
            wp_catalogo_texto += `E-mail: *`+contato_email+`* \n`;
        }
        
        if(contato_cnpj != ''){
            wp_catalogo_texto += `CNPJ: *`+contato_cnpj+`* \n`;
        }

        if(contato_cpf != ''){
            wp_catalogo_texto += `CPF: *`+contato_cpf+`* \n`;
        }

        wp_catalogo_texto += `\n`;

        var ldweb_produtos_catalogo = (localStorage.getItem('ldweb_produtos_catalogo')) ? JSON.parse(localStorage.getItem('ldweb_produtos_catalogo')) : [];
    
        if(ldweb_produtos_catalogo.length > 0){
    
            var qtde_produtos = ldweb_produtos_catalogo.length;
            var qtde_itens = 0;
    
            var wp_catalogo_texto_produtos = "";
    
            $(ldweb_produtos_catalogo).each(function(k, item){

                var produto_cod = item[4];
                var produto_nome = item[1];
                var produto_img = item[2];
                var produto_qtde = item[3];

                // wp_catalogo_texto_produtos += `Cod: *`+produto_cod+`* - `+produto_nome+` - Qtde: *`+produto_qtde+`* \n`;
                wp_catalogo_texto_produtos += produto_nome+` - Qtde: *`+produto_qtde+`* \n`;

                qtde_itens = qtde_itens + produto_qtde;

            });

            wp_catalogo_texto += wp_catalogo_texto_produtos;

            wp_catalogo_texto += `\nProdutos: *`+qtde_produtos+`* \n`;
            wp_catalogo_texto += `Qtde Total (Itens): *`+qtde_itens+`*`;

            var wp_link = 'https://api.whatsapp.com/send?phone=55'+catalogo_numero_whatsapp+'&text='+wp_catalogo_texto;
            window.open(encodeURI(wp_link), '_blank');

        }else{
            $('.carrinho-lateral-contato-item.validacao').fadeIn().html('Por favor, insira os produtos.');
        }

    });

    $(document).on('keyup', '.carrinho-lateral-contato-nome', function(){

        var catalogo_contato_nome = $(this).val();

        localStorage.setItem('ldweb_catalogo_contato_nome', catalogo_contato_nome);

    });

    $(document).on('keyup', '.carrinho-lateral-contato-email', function(){

        var catalogo_contato_email = $(this).val();

        localStorage.setItem('ldweb_catalogo_contato_email', catalogo_contato_email);

    });

    $(document).on('keyup', '.carrinho-lateral-contato-cnpj', function(){

        var catalogo_contato_email = $(this).val();

        localStorage.setItem('ldweb_catalogo_contato_cnpj', catalogo_contato_email);

    });

    $(document).on('keyup', '.carrinho-lateral-contato-cpf', function(){

        var catalogo_contato_email = $(this).val();

        localStorage.setItem('ldweb_catalogo_contato_cpf', catalogo_contato_email);

    });

    if($('.carrinho-lateral-contato-email').length == 0){
        localStorage.removeItem('ldweb_catalogo_contato_email');
    }

    if($('.carrinho-lateral-contato-cnpj').length == 0){
        localStorage.removeItem('ldweb_catalogo_contato_cnpj');
    }

    if($('.carrinho-lateral-contato-cpf').length == 0){
        localStorage.removeItem('ldweb_catalogo_contato_cpf');
    }
    
    setTimeout(function(){
        carrinho_load();
    }, 1500);

    document.addEventListener("visibilitychange", function() {
        carrinho_load();
    });

    /* Fim - Carrinho Lateral */

    /* Modal Maioridade */
    var modalmaioridadeexibido = localStorage.getItem('modal-maioridade-exibido');

    if(modalmaioridadeexibido == null){
        jQuery('.modal-maioridade').addClass('maioridade-ativo');
        localStorage.setItem('modal-maioridade-exibido', true);
    }

    jQuery('.modal-maioridade .btn-aceitar, .modal-maioridade .modal-shadow-m').click(function(){
        jQuery('.modal-maioridade').removeClass('maioridade-ativo');
    });

    jQuery('.modal-maioridade .btn-recusar').click(function(){
        window.location.href = "http://google.com";
    });
    
}(jQuery));  
