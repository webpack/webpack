## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] name[9,10] ,[10,11] name[12,13] )[13,14] =>[15,17] ([18,19] name[19,20] ,[20,21] name[22,23] )[23,24] =>[25,27] name[28,29] ;[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: VariableDeclaration[0,30] kind="var"
    declarations: VariableDeclarator[4,29]
      id: Identifier[4,5] name="f"
      init: ArrowFunctionExpression[8,29] expression
        params[0]: Identifier[9,10] name="a"
        params[1]: Identifier[12,13] name="b"
        body: ArrowFunctionExpression[18,29] expression
          params[0]: Identifier[19,20] name="c"
          params[1]: Identifier[22,23] name="d"
          body: Identifier[28,29] name="e"
```

## prints {"mode":"beautify"}: code

```
var f = (a, b) => (c, d) => e;
```

## prints {"mode":"minify"}: code

```
var f=(a,b)=>(c,d)=>e;
```
