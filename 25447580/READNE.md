# Run Code

## sql data

the sql data is located in data/survey_db.responses.json

## docker deploy

if you have docker in your computer, just simply run command below

```CMD
cd 25447580
docker compose up --build
```

## normal deploy

go to the .env file, uncomment the normal mongodb config for local mongodb without docker, then run command below
if you want to use docker back, then comment the local one and uncomment the docker config

```CMD
cd 25447580
npm install
npm run dev
```
