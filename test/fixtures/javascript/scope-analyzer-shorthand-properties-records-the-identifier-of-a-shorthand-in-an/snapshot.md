## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] ([13,14] {[14,15] name[16,17] ,[17,18] name[19,20] :[20,21] name[22,23] ,[23,24] [[25,26] name[26,27] ][27,28] :[28,29] name[30,31] }[32,33] )[33,34] ;[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,11]
      id: Identifier[6,7] name="a"
      init: Literal[10,11] value=1 raw="1"
  body[1]: ExpressionStatement[13,35]
    expression: ObjectExpression[14,33]
      properties[0]: Property[16,17] shorthand kind="init"
        key: Identifier[16,17] name="a"
        value: Identifier[16,17] name="a"
      properties[1]: Property[19,23] kind="init"
        key: Identifier[19,20] name="b"
        value: Identifier[22,23] name="a"
      properties[2]: Property[25,31] computed kind="init"
        key: Identifier[26,27] name="a"
        value: Identifier[30,31] name="a"
```

## prints {"mode":"beautify"}: code

```
const a = 1;
({ a: a, b: a, [a]: a });
```

## prints {"mode":"minify"}: code

```
const a=1;({a:a,b:a,[a]:a});
```

## prints {"mode":"copy"}: code

```
const a = 1; ({ a, b: a, [a]: a });
```

## parses {"entry":"analyzeScope"}: scopes

```
#0 global Program@0
  #1 module Program@0
    a [6,7] <- 6#1 16#1 22#1 26#1 30#1
shorthands: 16
```
