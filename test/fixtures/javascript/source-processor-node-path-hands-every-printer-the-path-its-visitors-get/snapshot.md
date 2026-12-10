## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,11] ([11,12] name[12,13] ,[13,14] [[15,16] name[16,17] ][17,18] )[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: VariableDeclaration[0,20] kind="const"
    declarations: VariableDeclarator[6,19]
      id: Identifier[6,7] name="a"
      init: CallExpression[10,19]
        callee: Identifier[10,11] name="f"
        arguments[0]: Identifier[12,13] name="b"
        arguments[1]: ArrayExpression[15,18]
          elements: Identifier[16,17] name="c"
```

## prints {"mode":"beautify"}: code

```
const a = f(b, [ c ]);
```

## prints {"mode":"minify"}: code

```
const a=f(b,[c]);
```
