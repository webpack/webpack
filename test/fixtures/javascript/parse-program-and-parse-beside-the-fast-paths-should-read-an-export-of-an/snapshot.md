## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] export[7,13] {[14,15] name[16,17] }[18,19] ;[19,20] export[21,27] {[28,29] name[30,31] }[32,33] name[34,38] string[39,44|40,43]="./b" ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: ExportNamedDeclaration[7,20]
    specifiers: ExportSpecifier[16,17]
      local: Identifier[16,17] name="a"
      exported: Identifier[16,17] name="a"
  body[2]: ExportNamedDeclaration[21,45]
    specifiers: ExportSpecifier[30,31]
      local: Identifier[30,31] name="b"
      exported: Identifier[30,31] name="b"
    source: Literal[39,44] value="./b" raw="'./b'"
```

## prints {"mode":"beautify"}: code

```
let a;
export { a };
export { b } from "./b";
```

## prints {"mode":"minify"}: code

```
let a;export{a};export{b}from"./b";
```

## prints {"mode":"copy"}: code

```
let a; export { a }; export { b } from './b';
```
