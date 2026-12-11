# e-sharp-frontend
混雑管理システム『E#』のフロントエンド(Web)

## 開発環境 (Docker)
React + TypeScript (Vite) を Docker 上で動かします。ホストに Node.js は不要です。
nginx がリバースプロキシとして HTTPS(自己署名証明書を自動生成。ブラウザの警告は無視して進んでください)で終端します。

```sh
# API 仕様 (docs/ サブモジュール) もまとめて取得する場合
git clone --recursive https://github.com/re-kousei-s/e-sharp-frontend.git

task up      # 起動 → https://localhost:5173
task --list  # 他のタスク一覧
```

## コマンド一覧 (Taskfile)
[Task](https://taskfile.dev) が必要です (`brew install go-task`)。

| コマンド | 内容 |
| --- | --- |
| `task up` | 開発環境を起動 (https://localhost:5173) |
| `task down` | 開発環境を停止 |
| `task restart` | 再起動 (down → up) |
| `task logs` | ログを表示 (Ctrl+C で終了) |
| `task clean` | コンテナとボリューム(証明書含む)を全て削除 |
| `task npm -- <引数>` | コンテナ内で npm を実行 (例: `task npm -- install axios`) |
| `task sh` | app コンテナ内のシェルに入る |
| `task typecheck` | TypeScript の型チェック |
| `task lint` | ESLint でコードをチェック (CI と同じ) |
| `task build` | 静的ファイルのビルドのみ (成果物は `src/dist`) |
| `task prod:up` | 本番構成を起動 (https://localhost:5174) |
| `task prod:down` | 本番構成を停止 |
| `task prod:logs` | 本番構成のログを表示 |
| `task prod:build` | 本番イメージをローカルでビルド |

※ `npm` / `sh` / `typecheck` / `lint` は起動中のコンテナで実行するため、先に `task up` が必要です。

## API モック & ドキュメント (docs/ サブモジュール)
API 仕様 [e-sharp-docs](https://github.com/re-kousei-s/e-sharp-docs) を `docs/` にサブモジュールとして入れています。
OpenAPI から Prism のモックサーバと Scalar のドキュメントを起動できます。

```sh
task mock:up    # 初回はサブモジュールの取得も自動で行う
```

- モック: https://localhost:5173/v1/ (開発環境の nginx 経由。`/v1` を外してモックへ転送)
  - 例: `https://localhost:5173/v1/events` → モックの `/events`
  - 本番のベース URL (`https://api.example.com/v1`) と同じ `/v1/...` の形で呼べる
  - 同一オリジンなので CORS の設定は不要
  - 認証が要る API は `Authorization: Bearer <何でもよい>`
  - モック未起動のときは 502 と「`task mock:up` を実行してください」が返ります
  - モックを直接叩く場合は http://localhost:4010 (こちらはパスに `/v1` を付けない)
- ドキュメント: http://localhost:8080
- ポートは `docs/compose/.env` で変更できます (初回に `.env.example` から自動作成)

| コマンド | 内容 |
| --- | --- |
| `task mock:up` | OpenAPI をバンドルしてモックとドキュメントを起動 |
| `task mock:down` | 停止 |
| `task mock:reset` | バンドル結果を消して起動し直す (仕様の変更を反映) |
| `task docs:init` | サブモジュールを取得 (`git clone` 後に 1 回。`git clone --recursive` なら不要) |
| `task docs:update` | サブモジュールを e-sharp-docs の最新に更新 (反映後 `git add docs` してコミット) |
| `task docs:openapi:*` | e-sharp-docs 側のタスクをそのまま実行 (例: `task docs:openapi:lint`) |

## 本番(リリース)
`main` にマージすると、[static-web-server](https://static-web-server.net/) の本番イメージが `ghcr.io/re-kousei-s/e-sharp-frontend` に push されます。
`compose-prod.yaml` で nginx(HTTPS) の配下で起動します。詳しくは [QA.md](QA.md) を参照してください。

起動コマンドや環境変数、CI の変更方法など、よくある疑問は [QA.md](QA.md) を参照してください。

## ディレクトリ構成
```
Dockerfile (dev / build / prod のマルチステージ)
compose.yaml (開発) / compose-prod.yaml (本番) / Taskfile.yml / README.md / QA.md
.github/ GitHub Actions (CI: リンター / Release: main マージで ghcr に push)
config/  環境変数ファイル (*.env)。compose.yaml の env_file から読み込まれる
proxy/   nginx (リバースプロキシ)。開発用/本番用の設定と証明書生成スクリプト。開発用は /v1/ を API モックへ転送
docs/    API 仕様 (サブモジュール: e-sharp-docs)。OpenAPI・モック・ドキュメント
src/     アプリ本体 (package.json, vite.config.ts, tsconfig.json, *.tsx など)
```
ソースを編集・保存するとブラウザが自動で更新されます (ホットリロード)。
