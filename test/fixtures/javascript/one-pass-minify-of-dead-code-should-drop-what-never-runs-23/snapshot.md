## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,11] =[12,13] [[14,15] num[15,16] ,[16,17] num[18,19] ][19,20] ;[20,21] false[22,27] ;[27,28] )[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ForStatement[0,30]
    init: VariableDeclaration[5,20] kind="var"
      declarations: VariableDeclarator[9,20]
        id: Identifier[9,11] name="se"
        init: ArrayExpression[14,20]
          elements[0]: Literal[15,16] value=1 raw="1"
          elements[1]: Literal[18,19] value=2 raw="2"
    test: Literal[22,27] value=false raw="false"
    body: EmptyStatement[29,30]
```

## prints {"mode":"beautify"}: code

```
for (var se = [1, 2]; false;) ;
```

## prints {"mode":"minify"}: code

```
for(var se=[1,2];false;);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var se=[1,2];
```

## prints {"mode":"copy"}: code

```
for (var se = [1, 2]; false;);

```
