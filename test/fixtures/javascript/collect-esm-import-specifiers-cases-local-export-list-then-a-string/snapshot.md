## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] export[13,19] {[20,21] name[22,23] }[24,25] ;[25,26] const[27,32] name[33,34] =[35,36] string[37,43|38,42]="from" ;[43,44] import[45,51] string[52,57|53,56]="./b" ;[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Literal[10,11] value=1 raw="1"
  body[1]: ExportNamedDeclaration[13,26]
    specifiers: ExportSpecifier[22,23]
      local: Identifier[22,23] name="a"
      exported: Identifier[22,23] name="a"
  body[2]: VariableDeclaration[27,44] kind="const"
    declarations: VariableDeclarator[33,43]
      id: Identifier[33,34] name="s"
      init: Literal[37,43] value="from" raw="\"from\""
  body[3]: ImportDeclaration[45,58]
    source: Literal[52,57] value="./b" raw="\"./b\""
```

## prints {"mode":"beautify"}: code

```
const a = 1;
export { a };
const s = "from";
import "./b";
```

## prints {"mode":"minify"}: code

```
const a=1;export{a};const s="from";import"./b";
```

## prints {"mode":"copy"}: code

```
const a = 1; export { a }; const s = "from"; import "./b";
```
