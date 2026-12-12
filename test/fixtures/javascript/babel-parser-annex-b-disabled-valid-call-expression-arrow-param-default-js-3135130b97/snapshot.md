## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] name[5,6] ([6,7] )[7,8] )[8,9] =>[10,12] num[13,14] ;[14,15] name[16,21] ([22,23] name[23,24] =[25,26] name[27,28] ([28,29] )[29,30] )[30,31] =>[32,34] num[35,36] ;[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExpressionStatement[0,15]
    expression: ArrowFunctionExpression[0,14] expression
      params: AssignmentPattern[1,8]
        left: Identifier[1,2] name="a"
        right: CallExpression[5,8]
          callee: Identifier[5,6] name="b"
      body: Literal[13,14] value=1 raw="1"
  body[1]: ExpressionStatement[16,37]
    expression: ArrowFunctionExpression[16,36] expression async
      params: AssignmentPattern[23,30]
        left: Identifier[23,24] name="a"
        right: CallExpression[27,30]
          callee: Identifier[27,28] name="b"
      body: Literal[35,36] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(a = b()) => 1;
async (a = b()) => 1;
```

## prints {"mode":"minify"}: code

```
(a=b())=>1;async(a=b())=>1;
```

## prints {"mode":"copy"}: code

```
(a = b()) => 1;
async (a = b()) => 1;

```
