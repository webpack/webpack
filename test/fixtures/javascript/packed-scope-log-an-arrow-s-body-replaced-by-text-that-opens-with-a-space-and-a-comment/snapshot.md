## tokenizes: tokens

```
export[0,6] const[7,12] name[13,14] =[15,16] ([17,18] name[18,19] ,[19,20] name[21,22] )[22,23] =>[24,26] name[27,28] &&[29,31] name[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExportNamedDeclaration[0,34]
    declaration: VariableDeclaration[7,34] kind="const"
      declarations: VariableDeclarator[13,33]
        id: Identifier[13,14] name="f"
        init: ArrowFunctionExpression[17,33] expression
          params[0]: Identifier[18,19] name="a"
          params[1]: Identifier[21,22] name="b"
          body: LogicalExpression[27,33] operator="&&"
            left: Identifier[27,28] name="a"
            right: Identifier[32,33] name="b"
```

## prints {"mode":"beautify"}: code

```
export const f = (a, b) => a && b;
```

## prints {"mode":"minify"}: code

```
export const f=(a,b)=>a&&b;
```

## prints {"mode":"copy"}: code

```
export const f = (a, b) => a && b;

```
