## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] string[13,19|14,18]="json" ;[19,20] import[21,27] name[28,31] name[32,36] string[37,53|38,52]="./package.json" with[54,58] {[59,60] name[61,65] :[65,66] string[67,73|68,72]="json" }[74,75] ;[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body[0]: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,10] name="type"
      init: Literal[13,19] value="json" raw="\"json\""
  body[1]: ImportDeclaration[21,76]
    specifiers: ImportDefaultSpecifier[28,31]
      local: Identifier[28,31] name="pkg"
    source: Literal[37,53] value="./package.json" raw="\"./package.json\""
    attributes: ImportAttribute[61,73]
      key: Identifier[61,65] name="type"
      value: Literal[67,73] value="json" raw="\"json\""
```

## prints {"mode":"beautify"}: code

```
const type = "json";
import pkg from "./package.json" with { type: "json" };
```

## prints {"mode":"minify"}: code

```
const type="json";import pkg from"./package.json"with{type:"json"};
```

## prints {"mode":"copy"}: code

```
const type = "json"; import pkg from "./package.json" with { type: "json" };
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    type [6,10] <- 6#1
    pkg [28,31]
```
