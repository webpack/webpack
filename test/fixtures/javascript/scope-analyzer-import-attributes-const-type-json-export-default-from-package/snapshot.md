## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] string[13,19|14,18]="json" ;[19,20] export[21,27] {[28,29] default[30,37] }[38,39] name[40,44] string[45,61|46,60]="./package.json" with[62,66] {[67,68] name[69,73] :[73,74] string[75,81|76,80]="json" }[82,83] ;[83,84] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,10] name="type"
      init: Literal[13,19] value="json" raw="\"json\""
  body[1]: ExportNamedDeclaration[21,84]
    specifiers: ExportSpecifier[30,37]
      local: Identifier[30,37] name="default"
      exported: Identifier[30,37] name="default"
    source: Literal[45,61] value="./package.json" raw="\"./package.json\""
    attributes: ImportAttribute[69,81]
      key: Identifier[69,73] name="type"
      value: Literal[75,81] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
const type = "json";
export { default } from "./package.json" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
const type="json";export{default}from"./package.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
const type = "json"; export { default } from "./package.json" with { type: "json" };
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    type [6,10] <- 6#1
```
