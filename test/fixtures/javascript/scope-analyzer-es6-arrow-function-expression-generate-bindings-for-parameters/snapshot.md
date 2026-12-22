## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] ([12,13] name[13,14] ,[14,15] name[16,17] ,[17,18] name[19,20] ,[20,21] name[22,23] )[23,24] =>[25,27] {[28,29] }[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: VariableDeclaration[0,30] kind="var"
    declarations: VariableDeclarator[4,30]
      id: Identifier[4,9] name="arrow"
      init: ArrowFunctionExpression[12,30]
        params[0]: Identifier[13,14] name="a"
        params[1]: Identifier[16,17] name="b"
        params[2]: Identifier[19,20] name="c"
        params[3]: Identifier[22,23] name="d"
        body: BlockStatement[28,30]
```

## prints {"mode":"beautify"}: code

```
var arrow = (a, b, c, d) => {};
```

## prints {"mode":"minify"}: code

```
var arrow=(a,b,c,d)=>{};
```

## prints {"mode":"copy"}: code

```
var arrow = (a, b, c, d) => {}
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    arrow [4,9] <- 4#1
    #2 function ArrowFunctionExpression@12
      a [13,14]
      b [16,17]
      c [19,20]
      d [22,23]
```
