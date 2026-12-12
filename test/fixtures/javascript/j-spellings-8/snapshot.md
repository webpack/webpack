## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,21|19,20]="k" ;[21,22] name[23,26] name[27,32] =[33,34] num[35,36] ,[36,37] name[39,45] =[46,47] num[48,49] ;[49,50] export[51,57] {[58,59] name[60,65] name[66,68] name[69,72] }[73,74] ;[74,75] name[76,83] .[83,84] name[84,87] ([87,88] name[88,93] ,[93,94] name[95,101] )[101,102] ;[102,103] export[104,110] {[111,112] name[113,119] name[120,122] default[123,130] ,[130,131] name[132,133] }[134,135] ;[135,136] end=137
```

## parses: tree

```
Program[0,137] sourceType="module"
  body[0]: ImportDeclaration[0,22]
    specifiers: ImportSpecifier[9,10]
      imported: Identifier[9,10] name="k"
      local: Identifier[9,10] name="k"
    source: Literal[18,21] value="k" raw="\"k\""
  body[1]: VariableDeclaration[23,50] kind="let"
    declarations[0]: VariableDeclarator[27,36]
      id: Identifier[27,32] name="first"
      init: Literal[35,36] value=1 raw="1"
    declarations[1]: VariableDeclarator[39,49]
      id: Identifier[39,45] name="second"
      init: Literal[48,49] value=2 raw="2"
  body[2]: ExportNamedDeclaration[51,75]
    specifiers: ExportSpecifier[60,72]
      local: Identifier[60,65] name="first"
      exported: Identifier[69,72] name="one"
  body[3]: ExpressionStatement[76,103]
    expression: CallExpression[76,102]
      callee: MemberExpression[76,87]
        object: Identifier[76,83] name="console"
        property: Identifier[84,87] name="log"
      arguments[0]: Identifier[88,93] name="first"
      arguments[1]: Identifier[95,101] name="second"
  body[4]: ExportNamedDeclaration[104,136]
    specifiers[0]: ExportSpecifier[113,130]
      local: Identifier[113,119] name="second"
      exported: Identifier[123,130] name="default"
    specifiers[1]: ExportSpecifier[132,133]
      local: Identifier[132,133] name="k"
      exported: Identifier[132,133] name="k"
```

## prints {"mode":"beautify"}: code

```
import { k } from "k";
let first = 1, second = 2;
export { first as one };
console.log(first, second);
export { second as default, k };
```

## prints {"mode":"minify"}: code

```
import{k}from"k";let first=1,second=2;export{first as one};console.log(first,second);export{second as default,k};
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
export{k}from"k";let o=1,e=2;export{o as one,e as default};console.log(o,e);
```

## prints {"mode":"copy"}: code

```
import { k } from "k";
let first = 1,
	second = 2;
export { first as one };
console.log(first, second);
export { second as default, k };

```
