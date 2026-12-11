## tokenizes: tokens

```
export[0,6] *[7,8] name[9,13] string[14,22|15,21]="./core" end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExportAllDeclaration[0,22]
    source: Literal[14,22] value="./core" raw="'./core'"
```

## prints {"mode":"beautify"}: code

```
export * from "./core";
```

## prints {"mode":"minify"}: code

```
export*from"./core";
```

## prints {"mode":"copy"}: code

```
export * from './core'
```
