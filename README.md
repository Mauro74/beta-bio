# Beta Bionics

## Created with [Vite js](https://vitejs.dev/), [React js](https://reactjs.org/) and [Styled Components](https://styled-components.com/)

### Getting started

- clone the repo

- run `npm install`

- then run `npm run dev`

## How to do a production deployment

The production enviornment is handled by a 3rd party provider. As we do not have permission to do a FTP deployment we will need to use SSH/rsync.

- npm run build
- rsync -hrvz -e 'ssh' ./dist/ havas@192.53.163.152:/var/www/betamain

You will be prompted for a password which can be found in the Team's Wiki tab.
