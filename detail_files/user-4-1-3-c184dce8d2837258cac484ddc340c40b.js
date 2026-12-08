$(function() {
    // ヘッダーのサイズ調整
    headerAdjust();
    $(window).on('scroll', function() {
        headerAdjust();
    });
    
    // カレンダー特定日の設定
    $('.day-list').each(function() {
        var month = $(this).attr('data-month');
        var day = $(this).attr('data-day');
        var color = $(this).attr('data-color');

        $('.makeshop-calendar' + month +' .day' + day).css({
            'background-color': color,
            'color': '#fff',
            'font-weight': 'bold',
            'height': '14px'
        });
    });
    
    // 検索フォーム
    $('.search-keyword, .search-price, .original-code').on('keypress', function(e) {
        if (e.keyCode == 13) {
            $('.search-url')[0].click();
        }
    });
    
    // ハンバーガーメニュー
    $('.openbtn').on('click', function() {
        $(this).toggleClass('active');
        $('#g-nav').toggleClass('panelactive');
    });
    
    // サイドメニューを閉じる
    $('#g-nav a').on('click', function() {
        $('.openbtn').removeClass('active');
        $('#g-nav').removeClass('panelactive');
    });
    
    // サイドメニューのカテゴリー開閉
    $('.accordion').on('click', function() {
        $(this).toggleClass('on').next().slideToggle();
        $('.accordion').not(this).removeClass('on').next('.close').slideUp();
    });
});

function headerAdjust() {
    var adjustPoint = 20;
    var scrollTop = $(window).scrollTop();
    if(scrollTop > adjustPoint) {
        $('.header').addClass('fix');
    } else {
        $('.header').removeClass('fix');
    }
}

function MakeShop_afterListCartEntry(data){
    if (!data.result) {
        data.method.modal(data.error.message, function() {
            location.href = '/view/item/' + data.systemCode;
        });

        return false;
    }
}

function MakeShop_afterListFavoriteEntry(data) {
    if (!data.result) {
        data.method.modal(data.error.message);
        return false;
    }

    $('a[href="' + data.source + '"]').addClass('hide').siblings('.favorite-on').removeClass('hide');

    return false;
}

function MakeShop_afterListFavoriteRemove(data) {
    if (!data.result) {
        data.method.modal(data.error.message);
        return false;
    }

    $('a[href="' + data.source + '"]').addClass('hide').siblings('.favorite-off').removeClass('hide');

    return false;
}



/* =====================================================================
   common.js &#8212; 「全ページ共通JS」欄に、既存JSの【末尾に追記】してください
   内容：ヘッダー（注目ワード・スマホ固定ヘッダー）/ スマホ用ドロワー / サイドナビ・ドロワーの車種・カテゴリ一覧
   ※ トップページにしかない要素（メインバナー・車種検索フォーム等）には一切触りません。
     → 商品ページなどでエラーにならず、既存JSの動きも止めません。
   ※ トップページJS(top.js)より前に読み込まれる位置に置いてください。
   ===================================================================== */

/* ===== ダミーデータ =====
   MakeShopに移すときは、この配列をカテゴリの階層（車種別特集ページ > メーカー > 車種（年式））から作ったデータに差し替えます。
   row は車種名の読みの「行」です（シートの五十音見出し用）。省略すると見出しなしで表示します。 */
/* =====================================================================
   車種データ（MakeShopのカテゴリCSVから作成）
   ・メーカー／車種／ジャンルは、カテゴリ識別コード（ct178 など）で指定しています。
     URLは、下の rnCategoryUrlPrefix + ID + rnCategoryUrlSuffix で自動で作られます。
   ・MakeShopのカテゴリを追加・変更したときは、このデータを更新します（CSVを渡していただければ作り直せます）。
   ・手動で足す場合は、車種を { name: "車種名", id: "ct999", genres: { "外装パーツ": "ct1000", "内装パーツ": "ct1001" } } の形で追加します。
     genres がない車種は、ジャンルが選べず、車種のカテゴリページへ移動します。
   ・ジャンル名の表示順は top.js の rnGenres で決まります（そこにない名前は最後に並びます）。
   サイドバー、スマホメニュー、トップの車種検索、メーカーボタン、ボトムシートの全部がここを参照します。
   ===================================================================== */
/* カテゴリページのURL： https://（お店のドメイン）/shopbrand/カテゴリID/#category の、ドメインより後ろの部分 */
const rnCategoryUrlPrefix = "/shopbrand/";
const rnCategoryUrlSuffix = "/#category";
function rnCatUrl(id) { return rnCategoryUrlPrefix + id + rnCategoryUrlSuffix; }

const rnCarSource = [
  { maker: "トヨタ", slug: "toyota", id: "ct178", models: [
    { name: "アクア", id: "I228734", genres: { "外装パーツ": "I228735", "内装パーツ": "I228736", "ライト系パーツ": "I228737", "その他": "I228738" } },
    { name: "40系 アルファード ヴェルファイア", id: "ct665", genres: { "外装パーツ": "ct667", "内装パーツ": "ct666", "ライト系パーツ": "ct668" } },
    { name: "30系ヴェルファイア/アルファード", id: "ct185", genres: { "外装パーツ": "ct202", "内装パーツ": "ct219", "ライト系パーツ": "ct236", "その他": "ct253", "お得なセット割": "ct270" } },
    { name: "50系 エスティマ", id: "ct189", genres: { "外装パーツ": "ct206", "内装パーツ": "ct223", "ライト系パーツ": "ct240", "その他": "ct257", "お得なセット割": "ct274" } },
    { name: "カローラクロス", id: "I232102", genres: { "外装パーツ": "ct480", "内装パーツ": "I232105", "ライト系パーツ": "ct481" } },
    { name: "カローラスポーツ", id: "I196754", genres: { "外装パーツ": "ct1044", "内装パーツ": "ct1043", "ライト系パーツ": "I196755" } },
    { name: "カローラセダン", id: "ct894", genres: { "外装パーツ": "ct896", "内装パーツ": "ct895", "ライト系パーツ": "ct897" } },
    { name: "カローラツーリング", id: "ct885", genres: { "外装パーツ": "ct887", "内装パーツ": "ct886", "ライト系パーツ": "ct888" } },
    { name: "クラウン 210系", id: "ct187", genres: { "外装パーツ": "ct204", "内装パーツ": "ct221", "ライト系パーツ": "ct238", "その他": "ct255", "お得なセット割": "ct272" } },
    { name: "クラウン 220系", id: "ct188", genres: { "外装パーツ": "ct205", "内装パーツ": "ct222", "ライト系パーツ": "ct239", "その他": "ct256", "お得なセット割": "ct273" } },
    { name: "クラウン クロスオーバー", id: "ct622", genres: { "外装パーツ": "ct624", "内装パーツ": "ct623", "ライト系パーツ": "ct625" } },
    { name: "クラウン スポーツ", id: "ct731", genres: { "外装パーツ": "ct733", "内装パーツ": "ct732", "ライト系パーツ": "ct734" } },
    { name: "クラウン セダン", id: "ct761", genres: { "外装パーツ": "ct763", "内装パーツ": "ct762", "ライト系パーツ": "ct764" } },
    { name: "クラウンエステート", id: "ct959", genres: { "外装パーツ": "ct961", "内装パーツ": "ct960", "ライト系パーツ": "ct962" } },
    { name: "C-HR", id: "ct179", genres: { "外装パーツ": "ct180", "内装パーツ": "ct214", "ライト系パーツ": "ct231", "その他": "ct248", "お得なセット割": "ct265" } },
    { name: "シエンタ", id: "I247893", genres: { "外装パーツ": "I247894", "内装パーツ": "ct564", "ライト系パーツ": "I247903" } },
    { name: "タウンエース", id: "ct676", genres: { "外装パーツ": "ct678", "内装パーツ": "ct677", "ライト系パーツ": "ct679" } },
    { name: "80系 ノア ヴォクシー エスクァイア", id: "ct889", genres: { "外装パーツ": "ct891", "内装パーツ": "ct890", "ライト系パーツ": "ct892" } },
    { name: "90系 ノア・ヴォクシー", id: "ct485", genres: { "外装パーツ": "ct487", "内装パーツ": "ct486", "ライト系パーツ": "ct488", "その他": "ct489", "お得なセット割": "ct490" } },
    { name: "ハイエース", id: "ct605", genres: { "外装パーツ": "ct606", "内装パーツ": "ct607", "ライト系パーツ": "ct608" } },
    { name: "ハイラックス GUN226", id: "ct1061", genres: { "外装パーツ": "ct1063", "内装パーツ": "ct1064", "ライト系パーツ": "ct1062" } },
    { name: "ハイラックス後期", id: "ct863", genres: { "外装パーツ": "ct865", "内装パーツ": "ct864", "ライト系パーツ": "ct866" } },
    { name: "86 BRZ", id: "ct795", genres: { "外装パーツ": "ct797", "内装パーツ": "ct796", "ライト系パーツ": "ct798" } },
    { name: "60系 ハリアー", id: "ct186", genres: { "外装パーツ": "ct203", "内装パーツ": "ct220", "ライト系パーツ": "ct237", "その他": "ct254", "お得なセット割": "ct271" } },
    { name: "80系ハリアー", id: "I212013", genres: { "外装パーツ": "I212016", "内装パーツ": "ct374", "ライト系パーツ": "ct375" } },
    { name: "50系プリウス", id: "ct181", genres: { "外装パーツ": "ct198", "内装パーツ": "ct215", "ライト系パーツ": "ct232", "その他": "ct249", "お得なセット割": "ct266" } },
    { name: "60系 プリウス", id: "ct618", genres: { "外装パーツ": "ct620", "内装パーツ": "ct619", "ライト系パーツ": "ct621" } },
    { name: "ヤリス", id: "ct193", genres: { "外装パーツ": "ct210", "内装パーツ": "ct227", "ライト系パーツ": "ct244", "その他": "ct261", "お得なセット割": "ct278" } },
    { name: "ヤリスクロス", id: "I213070", genres: { "外装パーツ": "I213073", "内装パーツ": "ct376", "ライト系パーツ": "I213072", "その他": "I213074" } },
    { name: "ライズ", id: "ct192", genres: { "外装パーツ": "ct209", "内装パーツ": "ct226", "ライト系パーツ": "ct243", "その他": "ct260", "お得なセット割": "ct277" } },
    { name: "RAV4", id: "ct191", genres: { "外装パーツ": "ct208", "内装パーツ": "ct225", "ライト系パーツ": "ct242", "その他": "ct259", "お得なセット割": "ct276" } },
    { name: "RAV4 AXAN64", id: "ct1033", genres: { "外装パーツ": "ct1035", "内装パーツ": "ct1036", "ライト系パーツ": "ct1034" } },
    { name: "ランドクルーザー 250", id: "ct825", genres: { "外装パーツ": "ct827", "内装パーツ": "ct826", "ライト系パーツ": "ct828" } },
    { name: "ランドクルーザー 70", id: "ct806", genres: { "外装パーツ": "ct808", "内装パーツ": "ct807", "ライト系パーツ": "ct809" } },
    { name: "ランドクルーザー FJ", id: "ct1045", genres: { "外装パーツ": "ct1047", "内装パーツ": "ct1048", "ライト系パーツ": "ct1046" } },
    { name: "ランドクルーザー プラド150系", id: "ct631", genres: { "外装パーツ": "ct633", "内装パーツ": "ct632", "ライト系パーツ": "ct634" } },
    { name: "ルーミー", id: "ct190", genres: { "外装パーツ": "ct207", "内装パーツ": "ct224", "ライト系パーツ": "ct241", "その他": "ct258", "お得なセット割": "ct275" } },
  ] },
  { maker: "ホンダ", slug: "honda", id: "ct285", models: [
    { name: "ヴェゼル", id: "ct325", genres: { "外装パーツ": "ct457", "内装パーツ": "ct458", "ライト系パーツ": "ct456" } },
    { name: "ヴェゼル RV系", id: "I222378", genres: { "外装パーツ": "I222379", "内装パーツ": "I222380", "ライト系パーツ": "I222381" } },
    { name: "N-VAN", id: "I223397" },
    { name: "N-BOX", id: "ct324" },
    { name: "【JF5/6】N-BOX/N-BOXカスタム", id: "I268407", genres: { "外装パーツ": "I268408", "内装パーツ": "I268409", "電子パーツ": "I268479" } },
    { name: "N-BOX/N-BOXカスタム JF5 JF6", id: "ct724", genres: { "外装パーツ": "ct726", "内装パーツ": "ct725", "ライト系パーツ": "ct727" } },
    { name: "N-BOXカスタム", id: "ct287", genres: { "外装パーツ": "ct292", "内装パーツ": "ct297", "ライト系パーツ": "ct302", "その他": "ct307", "お得なセット割": "ct312" } },
    { name: "N-WGN", id: "ct867", genres: { "外装パーツ": "ct869", "内装パーツ": "ct868", "ライト系パーツ": "ct870" } },
    { name: "GRフィット", id: "ct288", genres: { "外装パーツ": "ct293", "内装パーツ": "ct298", "ライト系パーツ": "ct303", "その他": "ct308", "お得なセット割": "ct313" } },
    { name: "ステップワゴン", id: "ct991" },
    { name: "ステップワゴン RP", id: "I245274", genres: { "外装パーツ": "I245275", "内装パーツ": "I245276", "ライト系パーツ": "I245277", "その他": "I245278" } },
    { name: "ステップワゴン RP6/RP7/RP8", id: "ct882", genres: { "外装パーツ": "ct989", "内装パーツ": "ct883", "ライト系パーツ": "ct990" } },
    { name: "ZR-V", id: "ct597", genres: { "外装パーツ": "ct598", "内装パーツ": "ct599", "ライト系パーツ": "ct600" } },
    { name: "WR-V", id: "ct799", genres: { "外装パーツ": "ct801", "内装パーツ": "ct800", "ライト系パーツ": "ct802", "電子パーツ": "I275122" } },
    { name: "フリード GT系", id: "ct858", genres: { "外装パーツ": "ct860", "内装パーツ": "ct859", "ライト系パーツ": "ct861" } },
  ] },
  { maker: "ニッサン", slug: "nissan", id: "ct282", models: [
    { name: "アリア", id: "I246979", genres: { "外装パーツ": "I246982", "内装パーツ": "I246980", "ライト系パーツ": "ct876" } },
    { name: "T33 エクストレイル", id: "I247110", genres: { "外装パーツ": "I247113", "内装パーツ": "ct590", "ライト系パーツ": "I247112" } },
    { name: "エルグランド E53系", id: "ct1071", genres: { "外装パーツ": "ct1073", "内装パーツ": "ct1074", "ライト系パーツ": "ct1072" } },
    { name: "オーラ", id: "ct872", genres: { "外装パーツ": "ct874", "内装パーツ": "ct873", "ライト系パーツ": "ct875" } },
    { name: "キックス P15", id: "I212010", genres: { "外装パーツ": "I212021", "内装パーツ": "I212011", "ライト系パーツ": "ct377" } },
    { name: "キックス P16", id: "ct1054", genres: { "外装パーツ": "ct1056", "内装パーツ": "ct1057", "ライト系パーツ": "ct1055" } },
    { name: "サクラ", id: "I246650", genres: { "外装パーツ": "ct533", "内装パーツ": "ct532" } },
    { name: "C27 セレナ", id: "ct283", genres: { "外装パーツ": "ct290", "内装パーツ": "ct295", "ライト系パーツ": "ct300", "その他": "ct305", "お得なセット割": "ct310" } },
    { name: "C28 セレナ", id: "ct588", genres: { "外装パーツ": "ct589", "内装パーツ": "ct591", "ライト系パーツ": "ct592" } },
    { name: "デイズ", id: "ct742", genres: { "外装パーツ": "ct744", "内装パーツ": "ct743", "ライト系パーツ": "ct745" } },
    { name: "E12 ノート", id: "ct284", genres: { "外装パーツ": "ct291", "内装パーツ": "ct296", "ライト系パーツ": "ct301", "その他": "ct306", "お得なセット割": "ct311" } },
    { name: "E13 ノート", id: "I215898", genres: { "外装パーツ": "I215899", "内装パーツ": "I215900", "ライト系パーツ": "I215901" } },
    { name: "リーフ", id: "ct898", genres: { "外装パーツ": "ct900", "内装パーツ": "ct899", "ライト系パーツ": "ct901" } },
    { name: "ルークス", id: "I247386", genres: { "ライト系パーツ": "I270156" } },
    { name: "ルークス 2025年(令和7年) 11月\uFF5E", id: "ct1006", genres: { "外装パーツ": "ct1008", "内装パーツ": "ct1009", "ライト系パーツ": "ct1007" } },
  ] },
  { maker: "マツダ", slug: "mazda", id: "ct315", models: [
    { name: "EKクロス", id: "ct323" },
    { name: "CX-3", id: "ct319" },
    { name: "CX-5", id: "ct320" },
    { name: "CX-5 KM系", id: "ct1080", genres: { "外装パーツ": "ct1082", "内装パーツ": "ct1083", "ライト系パーツ": "ct1081" } },
    { name: "CX-8", id: "ct321", genres: { "外装パーツ": "ct662", "内装パーツ": "ct661", "ライト系パーツ": "ct663" } },
    { name: "マツダ3", id: "ct322" },
  ] },
  { maker: "スズキ", slug: "suzuki", id: "ct316", models: [
    { name: "イグニス", id: "ct337" },
    { name: "エヴリィワゴン", id: "ct343" },
    { name: "ジムニー", id: "ct339" },
    { name: "スズキ ジムニー ノマド", id: "ct937", genres: { "外装パーツ": "ct939", "内装パーツ": "ct938", "ライト系パーツ": "ct940" } },
    { name: "スイフト ZCEDS ZDEDS ZCDDS ZDDDS", id: "I270711", genres: { "外装パーツ": "ct749", "内装パーツ": "ct748", "ライト系パーツ": "I270713" } },
    { name: "スペーシア カスタム MK32S MK42S", id: "ct341", genres: { "外装パーツ": "ct953", "内装パーツ": "ct952", "ライト系パーツ": "ct954" } },
    { name: "スペーシア カスタム ギア", id: "ct955", genres: { "外装パーツ": "ct957", "内装パーツ": "ct956", "ライト系パーツ": "ct958" } },
    { name: "スペーシア ベース", id: "ct927", genres: { "外装パーツ": "ct929", "内装パーツ": "ct928", "ライト系パーツ": "ct930" } },
    { name: "スペーシア・スペーシアカスタム MK94S MK54S", id: "ct813", genres: { "外装パーツ": "ct815", "内装パーツ": "ct814", "ライト系パーツ": "ct816" } },
    { name: "ソリオ", id: "ct340" },
    { name: "ソリオ ソリオバンデット MAD7S", id: "ct944", genres: { "外装パーツ": "ct946", "内装パーツ": "ct945", "ライト系パーツ": "ct947" } },
    { name: "ハスラー", id: "ct336", genres: { "外装パーツ": "ct628", "内装パーツ": "ct627", "ライト系パーツ": "ct629" } },
    { name: "フロンクス", id: "ct877", genres: { "外装パーツ": "ct879", "内装パーツ": "ct878", "ライト系パーツ": "ct880" } },
    { name: "ワゴンR", id: "ct342" },
  ] },
  { maker: "ダイハツ", slug: "daihatsu", id: "ct317", models: [
    { name: "ウェイク", id: "ct344" },
    { name: "タフト", id: "I213953", genres: { "外装パーツ": "ct437", "内装パーツ": "ct438", "ライト系パーツ": "ct439", "その他": "ct440" } },
    { name: "タント", id: "ct346" },
    { name: "タント カスタム", id: "ct983", genres: { "外装パーツ": "ct985", "内装パーツ": "ct986", "ライト系パーツ": "ct984" } },
    { name: "ハイゼット", id: "ct587", genres: { "外装パーツ": "ct602", "内装パーツ": "ct603", "ライト系パーツ": "ct604" } },
    { name: "ムーヴ LA850S LA860S", id: "ct968", genres: { "外装パーツ": "ct970", "内装パーツ": "ct969", "ライト系パーツ": "ct971" } },
    { name: "ムーヴ キャンバス", id: "ct593", genres: { "外装パーツ": "ct594", "内装パーツ": "ct595", "ライト系パーツ": "ct596" } },
    { name: "ロッキー", id: "ct345" },
  ] },
  { maker: "ミツビシ", slug: "mitsubishi", id: "ct286", models: [
    { name: "アウトランダー", id: "ct333" },
    { name: "EKクロス", id: "ct335", genres: { "外装パーツ": "ct853", "内装パーツ": "ct854", "ライト系パーツ": "ct855" } },
    { name: "エクリプス", id: "ct334" },
    { name: "デリカ ミニ 2025年9月まで", id: "ct651", genres: { "外装パーツ": "ct653", "内装パーツ": "ct652", "ライト系パーツ": "ct654" } },
    { name: "デリカ ミニ BA1/2/5/6A 2025年10月\uFF5E", id: "ct1026", genres: { "外装パーツ": "ct1030", "内装パーツ": "ct1029", "ライト系パーツ": "ct1031" } },
    { name: "デリカD:5", id: "ct289", genres: { "外装パーツ": "ct294", "内装パーツ": "ct299", "ライト系パーツ": "ct304", "その他": "ct309", "お得なセット割": "ct314" } },
    { name: "デリカミニ", id: "I259057", genres: { "内装パーツ": "I259060" } },
    { name: "トライトン", id: "ct849", genres: { "外装パーツ": "ct851", "内装パーツ": "ct850", "ライト系パーツ": "ct852" } },
  ] },
  { maker: "レクサス", slug: "lexus", id: "ct714", models: [
    { name: "RX", id: "ct884" },
    { name: "RZ450e", id: "ct715", genres: { "外装パーツ": "ct717", "内装パーツ": "ct716", "ライト系パーツ": "ct718" } },
    { name: "LBX", id: "ct785", genres: { "外装パーツ": "ct787", "内装パーツ": "ct786", "ライト系パーツ": "ct788" } },
  ] },
  { maker: "スバル", slug: "subaru", id: "ct318", models: [
    { name: "フォレスター", id: "ct330" },
    { name: "レヴォーグ", id: "ct331" },
  ] },
];

/* 上のIDデータから、画面で使う rnCarData（メーカー／車種／ジャンルのURL付き）を作ります */
let rnCarData = rnCarSource.map((maker) => ({
  maker: maker.maker,
  slug: maker.slug,
  url: rnCatUrl(maker.id),
  models: maker.models.map((model) => {
    const item = { name: model.name, url: rnCatUrl(model.id) };
    if (model.genres) {
      item.genres = {};
      Object.keys(model.genres).forEach((name) => { item.genres[name] = rnCatUrl(model.genres[name]); });
    }
    return item;
  }),
}));

/* 「カテゴリから探す」に表示するカテゴリ名（14個）。MakeShopのカテゴリ名と完全に同じにすると、そのカテゴリへリンクします */
const rnCategories = ["電装系パーツ", "マット", "LED", "LEDアクセサリー", "カッティングシート", "アクセサリー", "メッキパーツ", "アウトドア", "洗車アイテム", "洗車用品/ケア用品", "HID", "内装パーツ", "保護アイテム"];

/* ===== 共通部品 ===== */
const rnImageIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 4 4 3-3 4 4"/></svg>';
/* ダミー画像（グレーの枠＋画像アイコン）。実際の画像に差し替えるときは、この部品を <img> に置き換えます */
function rnPlaceholder() {
  const box = document.createElement("span");
  box.className = "rn-placeholder";
  box.setAttribute("aria-hidden", "true");
  box.innerHTML = rnImageIcon;
  return box;
}
function rnEscape(value) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function rnFillSelect(select, placeholder, entries) {
  select.replaceChildren(new Option(placeholder, ""));
  entries.forEach((entry) => select.add(new Option(entry.label, entry.value)));
}

/* ===== ヘッダー ===== */
/* PC検索欄の幅に合わせ、収まる注目ワードだけを1行に表示します。 */
function rnInitHotwords() {
  const visible = document.getElementById("rn-hotwords-visible");
  const more = document.getElementById("rn-hotwords-more");
  const overflow = document.getElementById("rn-hotwords-overflow");
  if (!visible) return;

  /* 「もっと見る」は使わず、入りきらない分は横スクロール（PC・スマホ共通）。念のため overflow 側に残っている語は戻します。 */
  if (overflow) visible.append(...overflow.querySelectorAll("a"));
  if (more) more.hidden = true;

  /* PC：スクロールバーは出さず、マウスのドラッグ（トラックパッドの横スワイプも可）で動かす */
  let startX = 0, startLeft = 0, dragging = false, moved = false;
  visible.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    dragging = true; moved = false; startX = e.clientX; startLeft = visible.scrollLeft;
  });
  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) moved = true;
    visible.scrollLeft = startLeft - dx;
  });
  window.addEventListener("pointerup", () => { dragging = false; });
  visible.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
}
/* ヘッダーの検索：Enterキーで、リンク型の検索ボタンを押したことにする */
function rnInitHeaderSearch() {
  const form = document.querySelector(".rn-header .rn-search");
  if (!form) return;
  const link = form.querySelector("a.search-url");
  form.addEventListener("submit", (e) => { e.preventDefault(); if (link) link.click(); });
}
/* スマホ：ヘッダーのロゴ段は画面上部に固定、注目ワードの行はスクロールで隠れる（固定の動きはCSSで行う）。
   ここでは、スクロールしたかどうかのクラス（rn-is-scrolled）だけを切り替えます。 */
function rnInitMobileHeader() {
  const header = document.querySelector(".rn-header");
  if (!header) return;
  const mq = window.matchMedia("(max-width: 899px)");
  const update = () => {
    header.classList.toggle("rn-is-scrolled", mq.matches && window.scrollY > 24);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
}

/* ===== スマートフォン用ハンバーガーメニュー ===== */
let rnMenuOpen = null, rnMenuClose = null, rnMenuDrawer = null, rnDrawerBackdrop = null, rnDrawerLastFocus = null;
/* ===== スマートフォン用ハンバーガーメニュー ===== */
function rnOpenDrawer() {
  rnDrawerLastFocus = document.activeElement;
  rnMenuDrawer.inert = false;
  rnMenuDrawer.setAttribute("aria-hidden", "false");
  rnMenuOpen.setAttribute("aria-expanded", "true");
  rnDrawerBackdrop.hidden = false;
  requestAnimationFrame(() => {
    rnMenuDrawer.classList.add("is-open");
    rnDrawerBackdrop.classList.add("is-open");
  });
  document.body.style.overflow = "hidden";
  rnMenuClose.focus();
}
function rnCloseDrawer() {
  rnMenuDrawer.classList.remove("is-open");
  rnDrawerBackdrop.classList.remove("is-open");
  rnMenuDrawer.setAttribute("aria-hidden", "true");
  rnMenuOpen.setAttribute("aria-expanded", "false");
  rnMenuDrawer.inert = true;
  rnDrawerBackdrop.hidden = true;
  document.body.style.overflow = "";
  if (rnDrawerLastFocus && rnDrawerLastFocus.focus) rnDrawerLastFocus.focus();
}
function rnInitDrawer() {
  rnMenuOpen = document.getElementById("rn-menu-open");
  rnMenuClose = document.getElementById("rn-menu-close");
  rnMenuDrawer = document.getElementById("rn-menu-drawer");
  rnDrawerBackdrop = document.getElementById("rn-drawer-backdrop");
  if (!rnMenuOpen || !rnMenuClose || !rnMenuDrawer || !rnDrawerBackdrop) return;
  rnMenuOpen.addEventListener("click", rnOpenDrawer);
  rnMenuClose.addEventListener("click", rnCloseDrawer);
  rnDrawerBackdrop.addEventListener("click", rnCloseDrawer);
  rnMenuDrawer.addEventListener("click", (event) => {
    if (event.target.closest("a")) rnCloseDrawer();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && rnMenuDrawer.classList.contains("is-open")) rnCloseDrawer();
    if (event.key === "Tab" && rnMenuDrawer.classList.contains("is-open")) {
      const focusable = Array.from(rnMenuDrawer.querySelectorAll('a[href], button:not([disabled]), summary'))
        .filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
}

/* ===== サイドナビ・ドロワー：車種から探す（メーカー > 車種） =====
   ※ コンテナに data-rn-server が付いている場合は、MakeShopのタグで出力済みなので何もしません。
   ★差し替え: rnCarData を MakeShop のカテゴリ階層から作ったデータに置き換えるか、
              この関数ごとループタグで書いたHTMLに置き換えます。 */
function rnBuildMakerGroup(maker, groupClass, modelClass) {
  const group = document.createElement("details");
  group.className = groupClass;
  const summary = document.createElement("summary");
  summary.textContent = maker.maker;
  group.append(summary);
  maker.models.forEach((model) => {
    const link = document.createElement("a");
    link.className = modelClass;
    link.href = model.url;
    const name = document.createElement("span");
    name.textContent = model.name;
    const thumbnail = rnPlaceholder();
    thumbnail.classList.add(modelClass + "__thumb");
    link.append(name, thumbnail);
    group.append(link);
  });
  return group;
}
/*function rnRenderNavMakers() {
  const sidebarMakers = document.getElementById("rn-sidebar-makers");
  const drawerMakers = document.getElementById("rn-drawer-makers");
  rnCarData.forEach((maker) => {
    if (sidebarMakers && !sidebarMakers.hasAttribute("data-rn-server")) sidebarMakers.append(rnBuildMakerGroup(maker, "rn-sidebar-maker", "rn-sidebar-model"));
    if (drawerMakers && !drawerMakers.hasAttribute("data-rn-server")) drawerMakers.append(rnBuildMakerGroup(maker, "rn-drawer-maker", "rn-drawer-model"));
  });
}*/
function rnRenderNavMakers() {
  const sidebarMakers = document.getElementById("rn-sidebar-makers");
  const drawerMakers = document.getElementById("rn-drawer-makers");
  const useSidebar = sidebarMakers && !sidebarMakers.hasAttribute("data-rn-server");
  const useDrawer = drawerMakers && !drawerMakers.hasAttribute("data-rn-server");
  if (useSidebar) sidebarMakers.replaceChildren();
  if (useDrawer) drawerMakers.replaceChildren();
  rnCarData.forEach((maker) => {
    if (useSidebar) sidebarMakers.append(rnBuildMakerGroup(maker, "rn-sidebar-maker", "rn-sidebar-model"));
    if (useDrawer) drawerMakers.append(rnBuildMakerGroup(maker, "rn-drawer-maker", "rn-drawer-model"));
  });
}
/* ===== サイドナビ・ドロワー：カテゴリ選択 =====
   ★差し替え: rnCategories と /view/category/category-N を、MakeShopのカテゴリ名・カテゴリURLに置き換えます。 */
function rnRenderNavCategories() {
  const targets = [
    document.getElementById("rn-drawer-category"),
    document.getElementById("rn-sidebar-category")
  ];
  const sidebarCategories = document.getElementById("rn-sidebar-categories");
  const drawerCategories = document.getElementById("rn-drawer-categories");
  rnCategories.forEach((name, index) => {
    const url = `/view/category/category-${index + 1}`;
    targets.forEach((select) => { if (select && !select.hasAttribute("data-rn-server")) select.add(new Option(name, url)); });
    if (sidebarCategories) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.className = "rn-sidebar__link";
      link.href = url;
      link.textContent = name;
      item.append(link);
      sidebarCategories.append(item);
    }
    if (drawerCategories) {
      const link = document.createElement("a");
      link.href = url;
      link.textContent = name;
      drawerCategories.append(link);
    }
  });
}

/* ===== MakeShopのカテゴリとの連動 =====
   module-header.html に出力した非表示のカテゴリ一覧（#rn-category-tree）を読み取り、
   ・「車種から探す」：上の rnCarData（CSVから作成した車種データ）を使います。
   ・「カテゴリから探す」：rnCategories（上のほう）の名前と同じカテゴリのURLを使います。
   名前が一致しないものは、元のダミーのまま（または表示しない）になります。
   ★ 名前は、MakeShopのカテゴリ名と【完全に同じ】にしてください。 */
function rnNormName(text) { return String(text).replace(/\s+/g, ""); }
function rnReadCategoryTree() {
  const tree = document.getElementById("rn-category-tree");
  if (!tree) return [];
  const readLink = (li) => {
    for (const child of li.children) if (child.tagName === "A") return { name: child.textContent.trim(), url: child.getAttribute("href") };
    return null;
  };
  const nodes = [];
  Array.from(tree.children).forEach((li) => {
    const self = readLink(li);
    if (!self) return;
    const children = [];
    Array.from(li.children).forEach((ul) => {
      if (ul.tagName === "UL") Array.from(ul.children).forEach((cli) => { const c = readLink(cli); if (c) children.push(c); });
    });
    nodes.push({ name: self.name, url: self.url, children });
  });
  return nodes;
}
function rnFindCategory(name) {
  const key = rnNormName(name);
  const tree = rnReadCategoryTree();
  const top = tree.find((node) => rnNormName(node.name) === key);
  if (top) return top;
  for (const node of tree) {
    const child = node.children.find((c) => rnNormName(c.name) === key);
    if (child) return { name: child.name, url: child.url, children: [] };
  }
  return null;
}
function rnFindCategoryUrl(name) {
  const found = rnFindCategory(name);
  if (!found && window.console) console.warn("[rn] MakeShopに同名のカテゴリがありません: " + name);
  return found ? found.url : null;
}
/* ===== サイドナビ・ドロワー：カテゴリーから探す =====
   表示するカテゴリーは、トップの「カテゴリから探す」と同じ rnCategories（上のほう）です。
   ・リンク先と下位カテゴリー：MakeShopの同名カテゴリ（非表示のカテゴリ一覧 #rn-category-tree）から自動で取得します。
   ・下位カテゴリーを手動で決めたい場合は、下の rnCategoryChildren にカテゴリ名をキーにして書きます（書いたものが優先されます）。
       例）"LED": [ { name: "LEDバルブ", id: "ct123" }, { name: "LEDテープ", url: "/shopbrand/ct124/#category" } ],
       id（カテゴリ識別コード）を書くと、URLは自動で作られます。url を直接書いてもOKです。
   ★カテゴリ名は、MakeShopのカテゴリ名と完全に同じにしてください。一致しないものは表示されません（コンソールに警告）。 */
const rnCategoryChildren = {
};
function rnBuildCategoryNode(node, groupClass, childClass, singleClass) {
  if (!node.children.length) {
    const single = document.createElement("a");
    single.className = singleClass;
    single.href = node.url;
    single.textContent = node.name;
    return single;
  }
  const group = document.createElement("details");
  group.className = groupClass;
  const summary = document.createElement("summary");
  summary.textContent = node.name;
  group.append(summary);
  [{ name: "すべての" + node.name, url: node.url }].concat(node.children).forEach((child) => {
    const link = document.createElement("a");
    link.className = childClass;
    link.href = child.url;
    const label = document.createElement("span");
    label.textContent = child.name;
    link.append(label);
    group.append(link);
  });
  return group;
}
function rnRenderNavCategoryList() {
  const nodes = [];
  rnCategories.forEach((name) => {
    const found = rnFindCategory(name);
    if (!found) { if (window.console) console.warn("[rn] MakeShopに同名のカテゴリがありません: " + name); return; }
    const manual = rnCategoryChildren[name];
    const children = manual ? manual.map((child) => ({ name: child.name, url: child.url || rnCatUrl(child.id) })) : found.children;
    nodes.push({ name: found.name, url: found.url, children });
  });
  [["rn-sidebar-cats", "rn-sidebar-maker", "rn-sidebar-model", "rn-sidebar-single"], ["rn-drawer-cats", "rn-drawer-maker", "rn-drawer-model", "rn-drawer-single"]].forEach(([id, group, child, single]) => {
    const container = document.getElementById(id);
    if (!container || !nodes.length) return;
    container.replaceChildren();   // ← この1行を追加
    nodes.forEach((node) => container.append(rnBuildCategoryNode(node, group, child, single)));
    const section = container.closest("section");
    if (section) section.hidden = false;
  });
}

/* ===== 初期化（要素がないページでは何もしません） ===== */
/* ===== 営業日カレンダー：休業日・今日の色付け（サイドナビ／ハンバーガーナビ共通） =====
   .day-list（ハンバーガー内は .rn-day-list）の data-day の日を、リニューアル前と同じ薄いピンクにします（文字は読める色に上書き）。
   「今月」のカレンダーの今日は水色で表示します。色を変えたい場合は下の2つの色を書き換えてください。 */
const rnCalendarHolidayColor = "#f9c6b8";
const rnCalendarTodayColor = "#00a0e9";
function rnInitCalendars() {
  const today = new Date().getDate();
  const textColor = (cell) => cell.cellIndex === 0 ? "#e0301e" : cell.cellIndex === 6 ? "#1b64c9" : "#222";
  document.querySelectorAll(".rn-sidebar-calendar").forEach((wrap) => {
    const cells = Array.from(wrap.querySelectorAll("table td"));
    const paint = (cell, background, color, weight) => {
      cell.style.setProperty("background-color", background, "important");
      cell.style.setProperty("color", color, "important");
      cell.style.setProperty("font-weight", weight, "important");
    };
    wrap.querySelectorAll(".day-list, .rn-day-list").forEach((input) => {
      const day = String(parseInt(input.dataset.day, 10));
      cells.forEach((cell) => { if (cell.textContent.trim() === day) paint(cell, rnCalendarHolidayColor, textColor(cell), "400"); });
    });
    if (wrap.querySelector(".calendar-title.this-month")) {
      cells.forEach((cell) => { if (cell.textContent.trim() === String(today)) paint(cell, rnCalendarTodayColor, "#fff", "700"); });
    }
  });
}

/* ===== 周年ロゴ：data-years の数字を、バッジの数字とロゴ下の「21年の…」に反映 ===== */
function rnInitAnniversary() {
  document.querySelectorAll(".rn-anniversary[data-years]").forEach((badge) => {
    const years = String(badge.dataset.years).trim();
    const num = badge.querySelector(".rn-anniversary__num b");
    if (num) num.textContent = years;
    badge.classList.toggle("rn-anniversary--long", years.length >= 3);
    badge.setAttribute("role", "img");
    badge.setAttribute("aria-label", years + "\u5468\u5e74");
    document.querySelectorAll(".rn-tagline__years").forEach((text) => { text.textContent = years; });
  });
}

/* ===== 下部固定メニュー：下にスクロールで隠し、上にスクロールで表示 ===== */
function rnInitBottomNav() {
  const nav = document.querySelector(".rn-bottom-nav");
  if (!nav) return;
  let lastY = window.pageYOffset, ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.pageYOffset, diff = y - lastY;
      const bottom = y + window.innerHeight >= document.documentElement.scrollHeight - 4;
      if (y < 60 || diff < -6 || bottom) nav.classList.remove("rn-is-hidden");
      else if (diff > 6) nav.classList.add("rn-is-hidden");
      if (Math.abs(diff) > 6) lastY = y;
      ticking = false;
    });
  }, { passive: true });
}

/* ===== 最近チェックしたアイテム：PCは左右の矢印で送る（新商品と同じ見た目。自動で流れる動きはなし）。
   スマホは横スワイプのまま。JSが動かなくても横スクロールで見られます。 ===== */
function rnInitCheckedSlider() {
  const list = document.querySelector(".rn-checked__list");
  if (!list || list.dataset.rnSlider) return;
  list.dataset.rnSlider = "1";
  const wrap = document.createElement("div");
  wrap.className = "rn-slider";
  list.parentNode.insertBefore(wrap, list);
  wrap.append(list);
  const makeButton = (direction, label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rn-slider__button rn-slider__button--" + direction;
    button.setAttribute("aria-label", label);
    wrap.append(button);
    return button;
  };
  const prev = makeButton("prev", "前の商品を見る");
  const next = makeButton("next", "次の商品を見る");
  const move = (direction) => {
    const card = list.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const cardWidth = card.getBoundingClientRect().width + gap;
    const perPage = Math.max(1, Math.round(list.clientWidth / cardWidth));
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
    const atStart = list.scrollLeft <= 2;
    if (direction > 0 && atEnd) list.scrollTo({ left: 0, behavior: "smooth" });
    else if (direction < 0 && atStart) list.scrollTo({ left: list.scrollWidth, behavior: "smooth" });
    else list.scrollBy({ left: direction * cardWidth * perPage, behavior: "smooth" });
  };
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  const update = () => wrap.classList.toggle("rn-slider--static", list.scrollWidth <= list.clientWidth + 2);
  update();
  window.addEventListener("resize", update);
  window.addEventListener("load", update);
}

function rnCommonInit() {
  rnRenderNavMakers();
  rnRenderNavCategoryList();
  rnRenderNavCategories();
  rnInitHotwords();
  rnInitHeaderSearch();
  rnInitMobileHeader();
  rnInitDrawer();
  rnInitCalendars();
  rnInitAnniversary();
  rnInitBottomNav();
  rnInitCheckedSlider();
  document.body.classList.add("rn-js-ready");
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", rnCommonInit);
else rnCommonInit();


const rnRowOrder = ["あ行", "か行", "さ行", "た行", "な行", "は行", "ま行", "や行", "ら行", "わ行"];
/* ジャンルの表示順（先頭に「すべて」が自動で入ります。選ぶと車種のカテゴリページへ移動）。車種ごとの genres（common.js の rnCarData）に同名のキーがあるものだけが、プルダウンに出ます */
const rnGenres = ["外装パーツ", "内装パーツ", "ライト系パーツ", "電子パーツ", "その他", "お得なセット割"];

/* ★差し替え: 以下3つはダミー。MakeShopのループタグ出力（HTML側）に置き換えるのが確実です */
const rnProducts = [
  { name: "LEDフォグランプ 2色切替モデル", price: "\u00A512,800" },
  { name: "車種専用 LEDルームランプ", price: "\u00A54,980" },
  { name: "ライセンスランプセット", price: "\u00A58,700" },
  { name: "ドアミラー ウインカーランプ", price: "\u00A56,980" }
];
const rnRanked = [
  { name: "LEDフォグランプ", price: "\u00A53,980" },
  { name: "車種専用ルームランプ", price: "\u00A55,480" },
  { name: "ライセンスランプ", price: "\u00A52,980" }
];
const rnNotices = [
  { date: "2026/11/17", title: "年末年始の営業日について" },
  { date: "2026/11/10", title: "適合表の更新について" },
  { date: "2026/11/01", title: "サイトリニューアルのお知らせ" }
];

/* ===== 要素（初期化時に取得） ===== */
let rnMaker = null, rnModel = null, rnGenre = null, rnMakerGrid = null;
let rnSheet = null, rnBackdrop = null, rnSheetList = null, rnSheetFilter = null, rnSheetTitle = null;
let rnLastFocus = null;

/* ===== 日付別キャンペーン・SALEバナー ===== */
/* ===== 日付別キャンペーン・SALEバナー ===== */
function rnInitDailyCampaigns() {
  const container = document.getElementById("rn-daily-campaigns"); /* なくても、メインバナーの日付指定は動きます */

  const todayDate = new Date().getDate();
  const matchesDays = (rule) => rule.split(",").some((part) => {
    const token = part.trim();
    const range = token.match(/^(\d+)\s*-\s*(\d+)$/);
    if (range) return todayDate >= Number(range[1]) && todayDate <= Number(range[2]);
    return todayDate === Number(token);
  });

  const dateGroupNames = [...new Set(
    Array.from(document.querySelectorAll("[data-date-group]"), (item) => item.dataset.dateGroup)
  )];
  dateGroupNames.forEach((name) => {
    const options = Array.from(document.querySelectorAll(`[data-date-group="${name}"]`));
    const selected = options.find((item) => item.dataset.days && matchesDays(item.dataset.days))
      || options.find((item) => item.hasAttribute("data-default"));
    options.forEach((item) => {
      if (item === selected) item.removeAttribute("hidden");
      else item.remove();
    });
  });

  /* グループなしで data-days だけ付いたメインバナーは、その日だけ表示（当てはまらなければ取り除く） */
  document.querySelectorAll("#rn-hero-track > [data-days]:not([data-date-group])").forEach((item) => {
    if (matchesDays(item.dataset.days)) item.removeAttribute("hidden");
    else item.remove();
  });

  if (!container) return;
  const campaignTypes = [...new Set(
    Array.from(container.querySelectorAll(".rn-campaign-set"), (set) => set.dataset.campaign)
  )];
  let anyActive = false;
  campaignTypes.forEach((type) => {
    const options = Array.from(container.querySelectorAll(`.rn-campaign-set[data-campaign="${type}"]`));
    const selected = options.find((set) => set.dataset.days && matchesDays(set.dataset.days))
      || options.find((set) => set.hasAttribute("data-default"));
    options.forEach((set) => { set.hidden = set !== selected; });
    if (selected) anyActive = true;
  });
  container.hidden = !anyActive;
}

/* ===== 車種から探す：プルダウン ===== */
/* ===== 車種から探す：プルダウン ===== */
function rnModelEntries() {
  const maker = rnCarData.find((entry) => entry.slug === rnMaker.value);
  rnFillSelect(rnModel, "車種を選択してください", maker ? maker.models.map((model, i) => ({ label: model.name, value: String(i) })) : []);
  rnModel.disabled = !maker;
}

/* ===== 車種から探す：メーカーボタン＋ボトムシート ===== */
function rnRenderMakerGrid() {
  if (!rnMakerGrid) return;
  rnMakerGrid.querySelectorAll("a.rn-maker-button").forEach((a) => a.remove());   // ← 追加
  rnCarData.forEach((maker) => {
    const link = document.createElement("a");
    link.className = "rn-maker-button";
    link.href = maker.url || `/view/category/${maker.slug}`; /* JavaScriptが動かないときはメーカーのカテゴリへ移動 */
    link.textContent = maker.maker;
    if (maker.models && maker.models.length) {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        rnOpenSheet(maker);
      });
    } /* 車種（子カテゴリ）がないメーカーは、そのままカテゴリへ移動 */
    rnMakerGrid.append(link);
  });
}
function rnRenderSheetList(maker) {
  rnSheetList.replaceChildren();
  const hasRows = maker.models.some((model) => model.row);
  const models = maker.models.slice();
  if (hasRows) {
    models.sort((a, b) => rnRowOrder.indexOf(a.row) - rnRowOrder.indexOf(b.row));
  }
  let currentRow = null;
  models.forEach((model) => {
    if (hasRows && model.row !== currentRow) {
      currentRow = model.row;
      const group = document.createElement("div");
      group.className = "rn-sheet__group";
      group.textContent = currentRow || "その他";
      rnSheetList.append(group);
    }
    const a = document.createElement("a");
    a.href = model.url;
    a.innerHTML = `${rnEscape(model.name)} <span aria-hidden="true">\u203A</span>`;
    rnSheetList.append(a);
  });
}
function rnOpenSheet(maker) {
  rnLastFocus = document.activeElement;
  rnSheetTitle.textContent = `${maker.maker}の車種（年式）を選ぶ`;
  rnRenderSheetList(maker);
  rnSheetFilter.value = "";
  rnBackdrop.hidden = false;
  rnSheet.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => rnSheet.classList.add("is-open"));
  document.body.style.overflow = "hidden"; /* 開いている間は背面をスクロールさせない */
  document.getElementById("rn-sheet-close").focus();
}
function rnCloseSheet() {
  rnSheet.classList.remove("is-open");
  rnSheet.setAttribute("aria-hidden", "true");
  rnBackdrop.hidden = true;
  document.body.style.overflow = "";
  if (rnLastFocus && rnLastFocus.focus) rnLastFocus.focus();
}
function rnFilterSheet() {
  const query = rnSheetFilter.value.trim().toLocaleLowerCase();
  let groupHeader = null;
  let groupVisible = false;
  const flush = () => { if (groupHeader) groupHeader.hidden = !groupVisible; };
  Array.from(rnSheetList.children).forEach((item) => {
    if (item.classList.contains("rn-sheet__group")) {
      flush();
      groupHeader = item;
      groupVisible = false;
            } else {
      const match = item.textContent.toLocaleLowerCase().includes(query);
      item.hidden = !match;
      if (match) groupVisible = true;
    }
  });
  flush();
}

/* ===== 一覧（MakeShopのタグに差し替える部分） ===== */
function rnRenderContent() {
  const categoryGrid = document.getElementById("rn-category-grid");
  if (categoryGrid) {
    categoryGrid.replaceChildren();   // ← 追加
    rnCategories.forEach((name, index) => {
      const a = document.createElement("a");
      a.className = "rn-category";
      a.href = rnFindCategoryUrl(name) || `/view/category/category-${index + 1}`;
      a.append(rnPlaceholder());
      const title = document.createElement("span");
      title.className = "rn-category__name";
      title.textContent = name;
      a.append(title);
      categoryGrid.append(a);
    });
  }
  const newItems = document.getElementById("rn-new-items");
  if (newItems) {
    rnProducts.forEach((product) => {
      const card = document.createElement("a");
      card.className = "rn-product-card";
      card.href = "#new-items";
      card.append(rnPlaceholder());
      const name = document.createElement("p"); name.textContent = product.name;
      const price = document.createElement("strong"); price.textContent = product.price;
      card.append(name, price); newItems.append(card);
    });
  }
  const ranking = document.getElementById("rn-ranking");
  if (ranking) {
    rnRanked.slice(0, 3).forEach((product, index) => {
      const card = document.createElement("a"); card.className = "rn-rank-card"; card.href = "#ranking";
      card.append(rnPlaceholder());
      const rank = document.createElement("span"); rank.className = "rn-rank-number"; rank.textContent = `${index + 1}位`;
      const name = document.createElement("p"); name.textContent = product.name;
      const price = document.createElement("strong"); price.textContent = product.price;
      card.append(rank, name, price); ranking.append(card);
    });
  }
  const notices = document.getElementById("rn-notices");
  if (notices) {
    rnNotices.slice(0, 3).forEach((notice) => {
      const li = document.createElement("li");
      const date = document.createElement("time"); date.textContent = notice.date;
      const title = document.createElement("span"); title.textContent = notice.title;
      li.append(date, title); notices.append(li);
    });
  }
}

/* ===== メインバナー（ループ、自動送り、手動スワイプ） ===== */
/* ===== メインバナー（ループ、自動送り、手動スワイプ） ===== */
const rnHeroInterval = 5000; /* メインバナーが自動で切り替わる間隔（ミリ秒）。0にすると自動切替なし */
function rnInitHeroDots() {
  const track = document.getElementById("rn-hero-track");
  const stage = document.getElementById("rn-hero-stage") || (track && track.parentElement);
  const dotsBox = document.getElementById("rn-dots");
  if (!track || !dotsBox || track.children.length < 2) return;
  /* 保存ファイルなど、すでに初期化済みの場合は複製と矢印を取り除いてからやり直す */
  Array.from(track.children).forEach((slide) => {
    if (slide.getAttribute("aria-hidden") === "true") slide.remove();
  });
  stage.querySelectorAll(".rn-hero__arrow").forEach((b) => b.remove());
  const originals = Array.from(track.children);
  const count = originals.length;
  const firstImage = originals[0].querySelector("img");
  if (firstImage) firstImage.loading = "eager";
  const makeClone = (slide) => {
    const clone = slide.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.querySelectorAll("a,button").forEach((element) => element.setAttribute("tabindex", "-1"));
    clone.querySelectorAll("img").forEach((image) => { image.alt = ""; image.loading = "eager"; });
    return clone;
  };
  track.insertBefore(makeClone(originals[count - 1]), originals[0]);
  track.append(makeClone(originals[0]));
  track.classList.add("rn-is-positioning", "rn-js");

  /* 画像の枚数ぶんのドット（クリックでその画像へ） */
  dotsBox.textContent = "";
  const dots = originals.map((slide, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `${i + 1}枚目のバナーを表示`);
    dotsBox.append(dot);
    return dot;
  });
  /* 左右の矢印（PCのみ表示） */
  const makeArrow = (dir, label) => {
      const button = document.createElement("button");
      button.type = "button";
    button.className = `rn-hero__arrow rn-hero__arrow--${dir}`;
    button.setAttribute("aria-label", label);
    stage.append(button);
    return button;
  };
  const prevButton = makeArrow("prev", "前のバナー");
  const nextButton = makeArrow("next", "次のバナー");

  let slideIndex = 1; // 先頭の本画像。左側に最後の画像（複製）を表示します。
  let timer = null;
  let settleTimer = null;
  let autoStartTimer = null;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const setActiveDot = (index) => {
    const originalIndex = (index - 1 + count) % count;
    dots.forEach((dot, i) => { dot.classList.toggle("is-active", i === originalIndex); if (i === originalIndex) dot.setAttribute("aria-current", "true"); else dot.removeAttribute("aria-current"); });
    Array.from(track.children).forEach((slide, i) => slide.classList.toggle("is-current", i === index));
  };
  const slideLeft = (index) => {
    const slide = track.children[index];
    const trackRect = track.getBoundingClientRect();
    const slideRect = slide.getBoundingClientRect();
    return track.scrollLeft + slideRect.left - trackRect.left - (track.clientWidth - slideRect.width) / 2;
  };
  const goTo = (index, smooth = true) => {
    slideIndex = index;
    const left = slideLeft(index);
    if (smooth) {
      track.scrollTo({ left, behavior: "smooth" });
    } else {
      const snapType = track.style.scrollSnapType;
      track.style.scrollSnapType = "none";
      track.scrollLeft = left;
      requestAnimationFrame(() => { track.style.scrollSnapType = snapType; });
    }
    setActiveDot(index);
  };
  const normalizeLoopEdge = () => {
    if (slideIndex === count + 1) goTo(1, false);
    else if (slideIndex === 0) goTo(count, false);
  };
  const step = (dir) => {
    normalizeLoopEdge();
    goTo(slideIndex + dir);
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(normalizeLoopEdge, 650);
  };
  const startAuto = () => {
    if (timer || document.hidden || !rnHeroInterval || reduced) return;
    timer = window.setInterval(() => step(1), rnHeroInterval);
  };
  const stopAuto = () => {
    window.clearInterval(timer);
    timer = null;
  };
  const restartAuto = () => { stopAuto(); startAuto(); };

  prevButton.addEventListener("click", () => { step(-1); restartAuto(); });
  nextButton.addEventListener("click", () => { step(1); restartAuto(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => {
    normalizeLoopEdge();
    goTo(i + 1);
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(normalizeLoopEdge, 650);
    restartAuto();
  }));

  const initializeFirstSlide = () => {
    stopAuto();
    window.clearTimeout(autoStartTimer);
    track.classList.add("rn-is-positioning");
    // レイアウトとブラウザーのスクロール位置復元が落ち着いてから、1枚目を中央に配置します。
    requestAnimationFrame(() => requestAnimationFrame(() => {
      goTo(1, false);
      requestAnimationFrame(() => track.classList.remove("rn-is-positioning"));
    }));
    autoStartTimer = window.setTimeout(startAuto, rnHeroInterval || 0);
  };
  initializeFirstSlide();
  window.addEventListener("pageshow", initializeFirstSlide);
  window.addEventListener("resize", () => goTo(slideIndex, false));
  track.addEventListener("scroll", () => {
    window.clearTimeout(settleTimer);
    settleTimer = window.setTimeout(() => {
      const trackCenter = track.getBoundingClientRect().left + track.clientWidth / 2;
      let closest = 0;
      let distance = Number.POSITIVE_INFINITY;
      Array.from(track.children).forEach((slide, index) => {
        const rect = slide.getBoundingClientRect();
        const delta = Math.abs(rect.left + rect.width / 2 - trackCenter);
        if (delta < distance) { closest = index; distance = delta; }
      });
      slideIndex = closest;
      setActiveDot(slideIndex);
      normalizeLoopEdge();
    }, 120);
  }, { passive: true });
  track.addEventListener("pointerdown", stopAuto, { passive: true });
  track.addEventListener("pointerup", startAuto, { passive: true });
  track.addEventListener("pointercancel", startAuto, { passive: true });
  stage.addEventListener("mouseenter", stopAuto);
  stage.addEventListener("mouseleave", startAuto);
  stage.addEventListener("focusin", stopAuto);
  stage.addEventListener("focusout", startAuto);
  document.addEventListener("visibilitychange", () => document.hidden ? stopAuto() : startAuto());
}

/* ===== 車種から探す：ジャンルのプルダウン（車種を選ぶと、その車種の genres から作る） ===== */
function rnGenreEntries() {
  const maker = rnCarData.find((entry) => entry.slug === rnMaker.value);
  const model = maker && rnModel.value !== "" ? maker.models[Number(rnModel.value)] : null;
  const genres = (model && model.genres) || {};
  const names = rnGenres.filter((name) => genres[name]).concat(Object.keys(genres).filter((name) => !rnGenres.includes(name)));
  rnFillSelect(rnGenre, names.length ? "ジャンルを選択してください" : "（ジャンル指定なし）", (names.length ? [{ label: "すべて", value: "__all__" }] : []).concat(names.map((name) => ({ label: name, value: name }))));
  rnGenre.disabled = !names.length;
}

const rnNewSliderInterval = 3000; /* 1枚ずつ自動で流れる間隔（ミリ秒）。3000 = 3秒。0にすると自動送りなし */
/* ===== 新商品スライダー（PC：左右の矢印で送る。スマホは横スワイプのまま） =====
   module-new.html の .rn-new-list を、矢印付きの枠で包みます。JSが動かなくても、横スクロールで見られます。 */
function rnInitSlider(list, interval) {
  if (!list || list.dataset.rnSlider) return;
  list.dataset.rnSlider = "1";
  const wrap = document.createElement("div");
  wrap.className = "rn-slider";
  list.parentNode.insertBefore(wrap, list);
  wrap.append(list);
  const makeButton = (direction, label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "rn-slider__button rn-slider__button--" + direction;
    button.setAttribute("aria-label", label);
    wrap.append(button);
    return button;
  };
  const prev = makeButton("prev", "前の商品を見る");
  const next = makeButton("next", "次の商品を見る");
  const move = (direction) => {
    const card = list.firstElementChild;
    if (!card) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const cardWidth = card.getBoundingClientRect().width + gap;
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 2;
    const atStart = list.scrollLeft <= 2;
    if (direction > 0 && atEnd) list.scrollTo({ left: 0, behavior: "smooth" });
    else if (direction < 0 && atStart) list.scrollTo({ left: list.scrollWidth, behavior: "smooth" });
    else list.scrollBy({ left: direction * cardWidth, behavior: "smooth" }) /* 1枚ずつ */;
  };
  /* 自動で流れる動き：rnNewSliderInterval ミリ秒ごとに次へ（0にすると自動送りなし）。
     マウスを乗せている間・キーボード操作中・タッチ中・タブが非表示の間は止まります。動きを減らす設定のOSでは自動送りしません。 */
  let timer = null;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
  const start = () => {
    stop();
    if (!interval || reduced) return;
    timer = setInterval(() => {
      if (document.hidden || wrap.classList.contains("rn-slider--static")) return;
      move(1);
    }, interval);
  };
  prev.addEventListener("click", () => { move(-1); start(); });
  next.addEventListener("click", () => { move(1); start(); });
  wrap.addEventListener("mouseenter", stop);
  wrap.addEventListener("mouseleave", start);
  wrap.addEventListener("focusin", stop);
  wrap.addEventListener("focusout", start);
  wrap.addEventListener("touchstart", stop, { passive: true });
  wrap.addEventListener("touchend", start, { passive: true });
  start();
  const update = () => wrap.classList.toggle("rn-slider--static", list.scrollWidth <= list.clientWidth + 2);
  update();
  window.addEventListener("resize", update);
  window.addEventListener("load", update);
}

function rnInitNewSlider() { rnInitSlider(document.querySelector(".rn-new-list"), rnNewSliderInterval); }

/* ===== 最新車種から探す：2段の横スクロール（画像はカテゴリページへのリンク。裏返しなし） ===== */
function rnInitNewCars() { /* 特別な処理は不要（リンクのみ） */ }

/* ===== 初期化（トップページ以外では何もしません） ===== */
function rnTopInit() {
  if (typeof rnCarData === "undefined") return; /* common.js が読み込まれていない */
  rnMaker = document.getElementById("rn-maker");
  rnModel = document.getElementById("rn-model");
  rnGenre = document.getElementById("rn-genre");
  rnMakerGrid = document.getElementById("rn-maker-grid");
  rnSheet = document.getElementById("rn-sheet");
  rnBackdrop = document.getElementById("rn-backdrop");
  rnSheetList = document.getElementById("rn-sheet-list");
  rnSheetFilter = document.getElementById("rn-sheet-filter");
  rnSheetTitle = document.getElementById("rn-sheet-title");

  /* 車種検索フォーム */
  const carForm = document.getElementById("rn-car-form");
  if (carForm && rnMaker && rnModel && rnGenre) {
    /*rnCarData.forEach((maker) => rnMaker.add(new Option(maker.maker, maker.slug)));*/
    rnFillSelect(rnMaker, "メーカーを選択してください", rnCarData.map((maker) => ({ label: maker.maker, value: maker.slug })));
    rnGenreEntries();
    rnMaker.addEventListener("change", () => { rnModelEntries(); rnGenreEntries(); });
    rnModel.addEventListener("change", rnGenreEntries);
    carForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const maker = rnCarData.find((entry) => entry.slug === rnMaker.value);
      const model = maker && maker.models[Number(rnModel.value)];
      if (!model) return;
      const genre = rnGenre.value;
      /* ジャンルを選んでいれば、そのジャンルのカテゴリURLへ。未選択・URLなしなら車種のカテゴリページへ */
      window.location.href = (genre && model.genres && model.genres[genre]) || model.url;
    });
  }

  /* 車種選択ボトムシート */
  if (rnSheet && rnBackdrop && rnSheetList && rnSheetFilter && rnSheetTitle) {
    rnRenderMakerGrid();
    const sheetClose = document.getElementById("rn-sheet-close");
    if (sheetClose) sheetClose.addEventListener("click", rnCloseSheet);
    rnBackdrop.addEventListener("click", rnCloseSheet);
    rnSheetFilter.addEventListener("input", rnFilterSheet);
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !rnBackdrop.hidden) rnCloseSheet();
    });
  }

  rnRenderContent();
  rnInitDailyCampaigns();
  rnInitHeroDots();
  rnInitNewSlider();
  rnInitNewCars();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", rnTopInit);
else rnTopInit();