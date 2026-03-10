
var nx = {};
var config = {};
var fn = {};
nx.today = function(){
    Date.prototype.yyyymmdd = function(){
        var yyyy = this.getFullYear().toString();
        var mm = (this.getMonth() + 1).toString();
        var dd = this.getDate().toString();
        return yyyy + '년 ' + (mm[1] ? mm : '0'+mm[0])+ '월 ' +(dd[1] ? dd : '0'+dd[0])+'일';
    };
    return (new Date).yyyymmdd();
};
nx.mobile = $('#wrap').hasClass('mobile');
nx.regiType = '';

jQuery.fn.center = function () {
    var top, left;

    top = (($(window).height() - $(this).outerHeight()) / 2) + $(window).scrollTop();
    left = (($(window).width() - $(this).outerWidth()) / 2) + $(window).scrollLeft();
    this.css('position','absolute');
    if($(this).hasClass('pop')){
        this.css('top', top + 'px');
    }
    this.css('left', left + 'px');
    return this;
};

nx.createAlert = function(_options_){
    var desc;
    desc = $('.pop-alert .pop-inner .desc');
    desc.html(_options_.desc);
    $('.pop-alert').show();
    setTimeout(function(){
        $('.pop-alert').addClass('pop-open');
    },200);
};
nx.customAlert = function(_title_){
    var $self = $(_title_);
    $self.show();
    setTimeout(function(){
        $self.addClass('pop-open');
    },200);
};

nx.alert = function(_type_){
    if($.isNumeric(_type_)){
        nx.createAlert({
            'desc' : nx.txt['alert' + _type_]
        });
    } else {
        nx.customAlert(_type_);
    }
    setTimeout(function(){
        if(nx.mobile){
            $('body, html').addClass('not_scroll');
            // $( 'body, html').scrollTop(500);
        } 
    }, 200);
    if(!nx.mobile){
        $.fn.fullpage.setAllowScrolling(false);
    }
};

(function($, $win, $doc, undefined){
    $doc.ready(function(){
        setTimeout(function(){
            $('.contents').addClass('load');
        },300);
        $('.pop .btn-close, .pop .btn-confirm').on('click', function(){
            if($('.pop-open').is('.pop-movie')) {
                $('.player').empty();
                if(!nx.mobile){
                    fn.audio();
                }
            }
            $(this).parents('.pop').removeClass('pop-open').hide();
            if($('.pop-open').length < 1 && !nx.mobile){
                $.fn.fullpage.setAllowScrolling(true);
            }
            if(nx.mobile){
                if(!$('.pop-regi, .pop-confirm').hasClass('pop-open')){
                    $('body, html').removeClass('not_scroll');
                }
                if($(this).parents('.pop-regi').length > 0){
                    $('body, html').scrollTop($('body').height());
                }
            }
        });
        $('.pop-confirm').on('click', '.btn-edit', function(){
            $(this).parents('.pop-confirm').find('.btn-close').trigger('click');
        });
        
        function showMovie(self){
            var url = self.data('url');
            $('.pop-movie').show();
            if(!nx.mobile){
                if(nx.isSound == true){
                    nx.isSound = true;
                    fn.audio();
                    nx.isSound = false;
                } else {
                    nx.isSound = true;
                }
            }
            setTimeout(function(){
                $('.pop-movie').removeClass('pop_close').addClass('pop-open');
            },200);
            $('.pop-movie').find('.player').html('<div class="iframe_cover"></div><iframe width="100%" height="100%" src="https://www.youtube.com/embed/'+ url +'?rel=0&amp;controls=1&amp;vq=hd1080&amp;showinfo=0&amp;autoplay=1" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>');
        }
        $('.btn-play').on('click', function(){
            var $self = $(this);
            showMovie($self);
        });
        
        var snsUrl = 'https://v4.nexon.com/kr-event';
        var twitterTxt = 'V4 [브이포] 새로운 소식 보러 가기!';
        // 페이스북 공유하기
        function shareFacebook(_share_) {
            FB.ui(_share_, function(response){});
        }
        // 트위터 공유하기
        function shareTwitter(url, txt){
            window.open('https://twitter.com/intent/tweet?text=' + txt + '&url=' + url, '', 'width=600, height=280');
        }
        $('.btn-f button').on('click', function(){
            var shareInfo = {
                method: 'share',
                href: snsUrl
            }
            shareFacebook(shareInfo);
        });
        $('.btn-t button').on('click', function(){
            shareTwitter(snsUrl, encodeURIComponent(twitterTxt));
        });
    });
})(jQuery, jQuery(window), jQuery(document));