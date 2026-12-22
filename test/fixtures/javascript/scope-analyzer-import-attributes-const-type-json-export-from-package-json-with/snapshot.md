## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] string[13,19|14,18]="json" ;[19,20] export[21,27] *[28,29] name[30,34] string[35,51|36,50]="./package.json" with[52,56] {[57,58] name[59,63] :[63,64] string[65,71|66,70]="json" }[72,73] ;[73,74] end=74
```

## parses: tree

```
Program[0,74] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,10] name="type"
      init: Literal[13,19] value="json" raw="\"json\""
  body[1]: ExportAllDeclaration[21,74]
    source: Literal[35,51] value="./package.json" raw="\"./package.json\""
    attributes: ImportAttribute[59,71]
      key: Identifier[59,63] name="type"
      value: Literal[65,71] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
const type = "json";
export * from "./package.json"with{
  type: "json"
};
```

## prints {"mode":"minify"}: code

```
const type="json";export*from"./package.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
const type = "json"; export * from "./package.json" with { type: "json" };
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    type [6,10] <- 6#1
```
