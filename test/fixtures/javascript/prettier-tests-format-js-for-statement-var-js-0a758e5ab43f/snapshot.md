## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] in[7,9] name[10,11] )[11,12] var[13,16] name[17,18] =[19,20] {[21,22] }[22,23] ;[23,24] [[25,26] ][26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ForInStatement[0,24]
    left: Identifier[5,6] name="a"
    right: Identifier[10,11] name="b"
    body: VariableDeclaration[13,24] kind="var"
      declarations: VariableDeclarator[17,23]
        id: Identifier[17,18] name="c"
        init: ObjectExpression[21,23]
  body[1]: ExpressionStatement[25,28]
    expression: ArrayExpression[25,27]
```

## prints {"mode":"beautify"}: code

```
for (a in b) var c = {};
[];
```

## prints {"mode":"minify"}: code

```
for(a in b)var c={};[];
```

## prints {"mode":"copy"}: code

```
for (a in b) var c = {}; [];

```
