## tokenizes: tokens

```
import[0,6] string[7,20|8,19]="./data.json" with[21,25] {[26,27] name[28,32] :[32,33] string[34,40|35,39]="json" }[41,42] ;[42,43] import[44,50] string[51,64|52,63]="./data.json" ;[64,65] import[66,72] string[73,86|74,85]="./data.json" with[87,91] {[92,93] name[94,98] :[98,99] string[100,106|101,105]="json" }[107,108] ;[108,109] import[110,116] string[117,130|118,129]="./data.json" with[131,135] {[136,137] name[138,142] :[142,143] string[144,149|145,148]="css" }[150,151] ;[151,152] end=153
```

## parses: tree

```
Program[0,153] sourceType="module"
  body[0]: ImportDeclaration[0,43]
    source: Literal[7,20] value="./data.json" raw="\"./data.json\""
    attributes: ImportAttribute[28,40]
      key: Identifier[28,32] name="type"
      value: Literal[34,40] value="json" raw="\"json\""
  body[1]: ImportDeclaration[44,65]
    source: Literal[51,64] value="./data.json" raw="\"./data.json\""
  body[2]: ImportDeclaration[66,109]
    source: Literal[73,86] value="./data.json" raw="\"./data.json\""
    attributes: ImportAttribute[94,106]
      key: Identifier[94,98] name="type"
      value: Literal[100,106] value="json" raw="\"json\""
  body[3]: ImportDeclaration[110,152]
    source: Literal[117,130] value="./data.json" raw="\"./data.json\""
    attributes: ImportAttribute[138,149]
      key: Identifier[138,142] name="type"
      value: Literal[144,149] value="css" raw="\"css\""
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
import"./data.json"with{type:"json"};import"./data.json";import"./data.json"with{type:"json"};import"./data.json"with{type:"css"};
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
import"./data.json"with{type:"json"};import"./data.json";import"./data.json"with{type:"css"};
```
