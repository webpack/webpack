## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,19|15,18]="./a" ;[19,20] var[21,24] name[25,30] =[31,32] num[33,34] ;[34,35] export[36,42] *[43,44] name[45,49] string[50,55|51,54]="./b" ;[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body[0]: ImportDeclaration[0,20]
    specifiers: ImportDefaultSpecifier[7,8]
      local: Identifier[7,8] name="a"
    source: Literal[14,19] value="./a" raw="'./a'"
  body[1]: VariableDeclaration[21,35] kind="var"
    declarations: VariableDeclarator[25,34]
      id: Identifier[25,30] name="plain"
      init: Literal[33,34] value=1 raw="1"
  body[2]: ExportAllDeclaration[36,56]
    source: Literal[50,55] value="./b" raw="'./b'"
```

## prints {"mode":"beautify"}: code

```
import a from "./a";
var plain = 1;
export * from "./b";
```

## prints {"mode":"minify"}: code

```
import a from"./a";var plain=1;export*from"./b";
```

## prints {"mode":"copy"}: code

```
import a from './a';
var plain = 1;
export * from './b';
```
