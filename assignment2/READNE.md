# Run Code

## sql data

the sql data is located in data/survey_db.responses.json

## deploy

### backend

#### docker deploy

if you have docker in your computer, just simply run command below

```CMD
cd assignment2/backend
docker compose up --build -d
```

#### normal deploy

go to the .env file, uncomment the normal mongodb config for local mongodb without docker, then run command below
if you want to use docker back, then comment the local one and uncomment the docker config

```CMD
cd assignment2/backend
npm install
npm run dev
```

### frontend

```CMD
cd assignment2/frontend
npm install
npm run dev
```
