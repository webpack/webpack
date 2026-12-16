## tokenizes: tokens

```
name[0,1] =[1,2] ([2,3] name[3,4] =>[4,6] name[6,7] *[7,8] num[8,9] )[9,10] ([10,11] num[11,12] )[12,13] ;[13,14] name[14,15] =[15,16] ([16,17] ([17,18] name[18,19] ,[19,20] name[20,21] )[21,22] =>[22,24] name[24,25] +/-[25,26] name[26,27] )[27,28] ([28,29] num[29,30] ,[30,31] num[31,32] )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[2,13]
        callee: ArrowFunctionExpression[3,9] expression
          params: Identifier[3,4] name="a"
          body: BinaryExpression[6,9] operator="*"
            left: Identifier[6,7] name="a"
            right: Literal[8,9] value=2 raw="2"
        arguments: Literal[11,12] value=4 raw="4"
  body[1]: ExpressionStatement[14,33]
    expression: AssignmentExpression[14,33] operator="="
      left: Identifier[14,15] name="y"
      right: CallExpression[16,33]
        callee: ArrowFunctionExpression[17,27] expression
          params[0]: Identifier[18,19] name="a"
          params[1]: Identifier[20,21] name="b"
          body: BinaryExpression[24,27] operator="+"
            left: Identifier[24,25] name="a"
            right: Identifier[26,27] name="b"
        arguments[0]: Literal[29,30] value=4 raw="4"
        arguments[1]: Literal[31,32] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
x = ((a) => a * 2)(4);
y = ((a, b) => a + b)(4, 5);
```

## prints {"mode":"minify"}: code

```
x=(a=>a*2)(4);y=((a,b)=>a+b)(4,5);
```

## prints {"mode":"minify","compress":{},"mangle":{},"module":false}: code

```
x=8,y=9;
```

## prints {"mode":"copy"}: code

```
x=(a=>a*2)(4);y=((a,b)=>a+b)(4,5)
```
