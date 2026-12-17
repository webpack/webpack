## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,13] export[15,21] {[22,23] name[24,25] }[26,27] name[28,32] string[33,38|34,37]="./a" ;[38,39] import[40,46] name[47,48] name[49,53] string[54,59|55,58]="./b" ;[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="const"
    declarations: VariableDeclarator[6,13]
      id: Identifier[6,9] name="num"
      init: Literal[12,13] value=1 raw="1"
  body[1]: ExportNamedDeclaration[15,39]
    specifiers: ExportSpecifier[24,25]
      local: Identifier[24,25] name="a"
      exported: Identifier[24,25] name="a"
    source: Literal[33,38] value="./a" raw="'./a'"
  body[2]: ImportDeclaration[40,60]
    specifiers: ImportDefaultSpecifier[47,48]
      local: Identifier[47,48] name="b"
    source: Literal[54,59] value="./b" raw="'./b'"
```

## prints {"mode":"beautify"}: code

```
const num = 1;

export { a } from "./a";
import b from "./b";
```

## prints {"mode":"minify"}: code

```
const num=1;export{a}from"./a";import b from"./b";
```

## prints {"mode":"copy"}: code

```
const num = 1

export { a } from './a';
import b from './b';
```
