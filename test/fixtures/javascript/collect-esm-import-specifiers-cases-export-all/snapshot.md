## tokenizes: tokens

```
export[0,6] *[7,8] name[9,13] string[14,19|15,18]="./a" ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExportAllDeclaration[0,20]
    source: Literal[14,19] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export * from "./a";
```

## prints {"mode":"minify"}: code

```
export*from"./a";
```
