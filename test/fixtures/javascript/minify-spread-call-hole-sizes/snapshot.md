## tokenizes: tokens

```
name[0,1] =[2,3] name[4,7] ([7,8] num[8,9] ,[9,10] ...[11,14] [[14,15] ,[15,16] num[17,18] ,[18,19] ,[20,21] ][21,22] ,[22,23] num[24,25] )[25,26] ;[26,27] name[28,29] =[30,31] new[32,35] name[36,39] ([39,40] num[40,41] ,[41,42] ...[43,46] [[46,47] ,[47,48] num[49,50] ,[50,51] ,[52,53] ][53,54] ,[54,55] num[56,57] )[57,58] ;[58,59] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body[0]: ExpressionStatement[0,27]
    expression: AssignmentExpression[0,26] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[4,26]
        callee: Identifier[4,7] name="foo"
        arguments[0]: Literal[8,9] value=1 raw="1"
        arguments[1]: SpreadElement[11,22]
          argument: ArrayExpression[14,22]
            elements[0]: null
            elements[1]: Literal[17,18] value=2 raw="2"
            elements[2]: null
        arguments[2]: Literal[24,25] value=3 raw="3"
  body[1]: ExpressionStatement[28,59]
    expression: AssignmentExpression[28,58] operator="="
      left: Identifier[28,29] name="x"
      right: NewExpression[32,58]
        callee: Identifier[36,39] name="foo"
        arguments[0]: Literal[40,41] value=1 raw="1"
        arguments[1]: SpreadElement[43,54]
          argument: ArrayExpression[46,54]
            elements[0]: null
            elements[1]: Literal[49,50] value=2 raw="2"
            elements[2]: null
        arguments[2]: Literal[56,57] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
x = foo(1, ...[, 2, ,], 3);
x = new foo(1, ...[, 2, ,], 3);
```

## prints {"mode":"minify"}: code

```
x=foo(1,...[,2,,],3);x=new foo(1,...[,2,,],3);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
x=foo(1,void 0,2,void 0,3),x=new foo(1,void 0,2,void 0,3);
```

## prints {"mode":"copy"}: code

```
x = foo(1, ...[, 2, ,], 3);
x = new foo(1, ...[, 2, ,], 3);

```
