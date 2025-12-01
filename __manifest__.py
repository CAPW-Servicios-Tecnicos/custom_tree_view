{
    "name": "Personalized Column View",
    "version": "17.0",
    "price": '00',
    "currency": 'USD',
    "category": "Web",
    "author": "FOSS INFOTECH PVT LTD",
    "website": "https://fossinfotech.com",
    "license": "Other proprietary",
    "summary": "'Personalized Column View' allows each user to customize the width of columns in list views according to their individual preferences. This feature enhances usability by adapting the interface to each user’s workflow and screen size.",
    "depends": ["web"],
    "assets": {
        "web.assets_backend": [
            "https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js",
            "custom_tree_view/static/src/js/custom_list_renderer.js",
            "custom_tree_view/static/src/css/custom_list_styles.css",
        ]
        },
    'images': [
        'static/description/banner.png',
        'static/description/icon.png',
        'static/description/index.html',
    ],
    "installable": True,
    "auto_install": False,
    "application": False,
}
