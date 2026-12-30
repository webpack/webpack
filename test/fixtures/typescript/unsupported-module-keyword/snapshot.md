## blanks: errors

```
error[0,6]:unsupported-typescript-syntax
```

## writes TypeScript's nodes: tree

```
Program[0,17] sourceType="module"
  body: TSModuleDeclaration[0,16] kind="module"
    id: Identifier[7,13] name="Legacy"
    body: TSModuleBlock[14,16]
```

## prints {"typescript":true,"mode":"beautify"}: code

```
module Legacy {}
```

## prints {"typescript":true,"mode":"minify"}: code

```
module Legacy{}
```
