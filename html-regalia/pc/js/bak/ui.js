nx.isSound = true;

(function($, $win, $doc, undefined){
    function setPlayer(){
        var winH, winW, h, w;
        winH = $win.height();
        winW = $win.width();
        winW = winW < 1200 ? 1200 : winW;
        winH = winH < 1000 ? 1000 : winH;
        h = winH;
        w = 16 * h / 9;
        if(w < winW){
            w = winW;
            h = 9 * w / 16;
        }
        $('#player').css({
            'width': w,
            'height': h
        });
    }
    $win.on('resize', function(){
        setPlayer();
    });

    $doc.ready(function(){
        setPlayer();
        
        $('.contents').fullpage({
            anchors: ['Main', 'Main_02', 'Main_03', 'Main_04'],
            menu: '#header',
            scrollingSpeed: 600,
            keyboardScrolling: false,
            responsiveHeight: 851,
            afterLoad: function(anchorLink, index) {
               if(anchorLink == 'Main'){
                    $('video').trigger('play');
                } else  if(anchorLink == 'Main_02'){
					 $('video').trigger('play');
				} else  if(anchorLink == 'Main_03'){
					 $('video').trigger('play');
				} else  if(anchorLink == 'Main_04'){
					 $('video').trigger('play');
				}
            },
            onLeave: function(index, nextIndex, direction){
            },
        });
        function fluctuate(bar) {
            var height = Math.floor(Math.random() * 23) + 1;
            bar.animate({
                height: height
            }, 200,function() {
                fluctuate($(this));
            });
        }
        $('.sound').on('click', function(){
            fn.audio();
        });
        
        $('.btn-share').on('mouseenter', function(){
            $target = $('.btn-share');
            $target.find('ul').show();
            $target.addClass('on');
        });
        $('.btn-share').on('mouseleave', function(){
            $target = $('.btn-share');
            $target.find('ul').hide();
            $target.removeClass('on');
        });
        fn.audio = function(){
            var $audio = $('#audio');
            var $btnBar = $('.bar');
            if(nx.isSound){
                $audio.trigger('pause');
                $btnBar.stop();
                nx.isSound = false;
            }else{
                $audio.trigger('play');
                $btnBar.each(function(i) {
                    fluctuate($(this));
                });
                nx.isSound = true;
            }
        }
        // 크롬 브라우저 제외 오디오 자동 재생
        var isChrome = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
        if(isChrome) nx.isSound = true;
        else nx.isSound = false;
        fn.audio();
    });
})(jQuery, jQuery(window), jQuery(document));