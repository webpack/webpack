## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] num[17,18] ;[18,19] export[20,26] default[27,34] function[35,43] ([44,45] )[45,46] {[47,48] }[48,49] export[50,56] {[57,58] name[59,60] name[61,63] name[64,65] }[66,67] ;[67,68] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: ExportNamedDeclaration[0,19]
    declaration: VariableDeclaration[7,19] kind="const"
      declarations: VariableDeclarator[13,18]
        id: Identifier[13,14] name="a"
        init: Literal[17,18] value=1 raw="1"
  body[1]: ExportDefaultDeclaration[20,49]
    declaration: FunctionDeclaration[35,49]
      body: BlockStatement[47,49]
  body[2]: ExportNamedDeclaration[50,68]
    specifiers: ExportSpecifier[59,65]
      local: Identifier[59,60] name="a"
      exported: Identifier[64,65] name="b"
```

## prints {"mode":"beautify"}: code

```
export const a = 1;
export default function () {}
export { a as b };
```

## prints {"mode":"minify"}: code

```
export const a=1;export default function(){}export{a as b};
```

## prints {"mode":"copy"}: code

```
export const a = 1;
export default function () {}
export { a as b };
```
