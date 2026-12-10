## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,13] name[14,18] string[19,24|20,23]="./a" ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportAllDeclaration[0,25]
    exported: Identifier[12,13] name="é"
    source: Literal[19,24] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export * as é from "./a";
```

## prints {"mode":"minify"}: code

```
export*as é from"./a";
```
