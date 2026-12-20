## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] }[17,18] name[19,23] string[24,29|25,28]="./a" ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExportNamedDeclaration[0,30]
    specifiers: ExportSpecifier[9,16]
      local: Identifier[9,16] name="default"
      exported: Identifier[9,16] name="default"
    source: Literal[24,29] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export { default } from "./a";
```

## prints {"mode":"minify"}: code

```
export{default}from"./a";
```
