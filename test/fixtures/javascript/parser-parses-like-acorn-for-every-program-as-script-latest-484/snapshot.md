## tokenizes: tokens

```
for[0,3] ([4,5] name[5,10] name[11,12] =[13,14] name[15,16] ,[16,17] name[18,19] =[20,21] name[22,23] ;[23,24] name[25,26] ;[26,27] name[28,29] ++/--[29,31] )[31,32] {[33,34] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ForStatement[0,35]
    init: VariableDeclaration[5,23] kind="using"
      declarations[0]: VariableDeclarator[11,16]
        id: Identifier[11,12] name="x"
        init: Identifier[15,16] name="a"
      declarations[1]: VariableDeclarator[18,23]
        id: Identifier[18,19] name="y"
        init: Identifier[22,23] name="b"
    test: Identifier[25,26] name="x"
    update: UpdateExpression[28,31] operator="++"
      argument: Identifier[28,29] name="x"
    body: BlockStatement[33,35]
```

## prints {"mode":"beautify"}: code

```
for (using x = a, y = b; x; x++) {}
```

## prints {"mode":"minify"}: code

```
for(using x=a,y=b;x;x++){}
```
