## tokenizes: tokens

```
name[0,1] =[1,2] name[2,7] ([7,8] num[8,9] ,[9,10] num[10,11] comment[11,16|13,14|11,13]/* )[16,17] ;[17,18] name[18,19] =[19,20] name[20,25] comment[25,30|27,28|25,27]/* ([30,31] num[31,32] ,[32,33] num[33,34] )[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[2,17]
        callee: Identifier[2,7] name="Array"
        arguments[0]: Literal[8,9] value=1 raw="1"
        arguments[1]: Literal[10,11] value=2 raw="2"
  body[1]: ExpressionStatement[18,35]
    expression: AssignmentExpression[18,35] operator="="
      left: Identifier[18,19] name="y"
      right: CallExpression[20,35]
        callee: Identifier[20,25] name="Array"
        arguments[0]: Literal[31,32] value=1 raw="1"
        arguments[1]: Literal[33,34] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = Array(1, 2);
y = Array(1, 2);
```

## prints {"mode":"minify"}: code

```
x=Array(1,2);y=Array(1,2);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":"all"}}: code

```
x=Array(1,2/*c*/),y=Array/*c*/(1,2);
```

## prints {"mode":"copy"}: code

```
x=Array(1,2/*c*/);y=Array/*c*/(1,2)
```
