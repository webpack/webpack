## tokenizes: tokens

```
export[0,6] {[7,8] default[9,16] }[17,18] name[19,23] string[24,31|25,30]="other" end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExportNamedDeclaration[0,31]
    specifiers: ExportSpecifier[9,16]
      local: Identifier[9,16] name="default"
      exported: Identifier[9,16] name="default"
    source: Literal[24,31] value="other" raw="\"other\""
```

## prints {"mode":"beautify"}: code

```
export { default } from "other";
```

## prints {"mode":"minify"}: code

```
export{default}from"other";
```

## prints {"mode":"copy"}: code

```
export { default } from "other"
```
