## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[14,15] [[15,16] string[16,19|17,18]="a" ,[19,20] string[20,24|21,23]="b\"" ][24,25] ;[25,26] name[26,27] ([27,28] string[28,32|29,31]="d'" )[32,33] ;[33,34] import[34,40] ([40,41] string[41,44|42,43]="x" )[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ExportNamedDeclaration[0,26]
    declaration: VariableDeclaration[7,26] kind="const"
      declarations: VariableDeclarator[13,25]
        id: Identifier[13,14] name="q"
        init: ArrayExpression[15,25]
          elements[0]: Literal[16,19] value="a" raw="\"a\""
          elements[1]: Literal[20,24] value="b\"" raw="'b\"'"
  body[1]: ExpressionStatement[26,34]
    expression: CallExpression[26,33]
      callee: Identifier[26,27] name="g"
      arguments: Literal[28,32] value="d'" raw="\"d'\""
  body[2]: ExpressionStatement[34,45]
    expression: ImportExpression[34,45]
      source: Literal[41,44] value="x" raw="\"x\""
```

## prints {"mode":"beautify"}: code

```
export const q = ["a", 'b"'];
g("d'");
import("x");
```

## prints {"mode":"minify"}: code

```
export const q=["a",'b"'];g("d'");import("x");
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":true,"ecma":2020}: code

```
export const q=[`a`,`b"`];g(`d'`),import("x");
```

## prints {"mode":"copy"}: code

```
export const q=["a",'b"'];g("d'");import("x")
```
