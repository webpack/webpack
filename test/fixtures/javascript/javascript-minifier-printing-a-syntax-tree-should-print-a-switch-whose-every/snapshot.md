## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ,[7,8] name[8,9] =[9,10] num[10,11] ;[11,12] switch[12,18] ([18,19] name[19,20] ++/--[20,22] )[22,23] {[23,24] default[24,31] :[31,32] name[32,33] ++/--[33,35] }[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,5] name="a"
      init: Literal[6,7] value=1 raw="1"
    declarations[1]: VariableDeclarator[8,11]
      id: Identifier[8,9] name="b"
      init: Literal[10,11] value=2 raw="2"
  body[1]: SwitchStatement[12,36]
    discriminant: UpdateExpression[19,22] operator="--"
      argument: Identifier[19,20] name="a"
    cases: SwitchCase[24,35]
      consequent: ExpressionStatement[32,35]
        expression: UpdateExpression[32,35] operator="++"
          argument: Identifier[32,33] name="b"
```

## prints {"mode":"beautify"}: code

```
var a = 1, b = 2;
switch (a--) {
  default:
    b++;
}
```

## prints {"mode":"minify"}: code

```
var a=1,b=2;switch(a--){default:b++}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
var a=1,b=2;a--,b++;
```

## prints {"mode":"copy"}: code

```
var a=1,b=2;switch(a--){default:b++}
```
