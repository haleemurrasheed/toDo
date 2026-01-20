const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
    // Mode sollte für die Entwicklung auf 'development' stehen
    // für besseres Debugging (Source Maps)
    mode: 'development',

    entry: './src/index.js',

    output: {
        path: path.resolve(__dirname, "dist"),
        filename: 'main.js',
        clean: true, // Löscht alte Dateien im dist-Ordner automatisch
    },

    // Das 'eval-source-map' aus deinem 1. Beispiel ist super für Dev!
    devtool: 'eval-source-map',

    devServer: {
        static: './dist',
        port: 8080,
        open: true, // Öffnet den Browser automatisch
        hot: true,  // Änderungen werden ohne Refresh sofort sichtbar
        compress: true,
        // Wichtig: Beobachtet auch die HTML Datei auf Änderungen
        watchFiles: ['./src/**/*.html'], 
    },

    module: {
        rules: [
            // CSS Loader
            {
                test: /\.css$/i,
                use: ['style-loader', 'css-loader'],
            },
            // Bilder Handling (Standard in Webpack 5)
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,
                type: 'asset/resource',
            },
            // Fonts Handling
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i,
                type: 'asset/resource',
            },
        ],
    },

    plugins: [
        new HtmlWebpackPlugin({
            // Achte darauf, ob deine Datei 'template.html' oder 'index.html' heißt!
            template: './src/template.html', 
        }),
    ],

    resolve: {
        extensions: ['.js', '.json'],
    },
};