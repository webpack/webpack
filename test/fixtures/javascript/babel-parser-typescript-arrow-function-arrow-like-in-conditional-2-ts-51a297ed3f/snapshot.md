## tokenizes: tokens

```
num[0,1] ?[2,3] name[4,5] =>[6,8] ([9,10] name[10,13] =[14,15] name[16,17] )[17,18] :[19,20] name[21,22] =>[23,25] num[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: ConditionalExpression[0,27]
      test: Literal[0,1] value=0 raw="0"
      consequent: ArrowFunctionExpression[4,18] expression
        params: Identifier[4,5] name="v"
        body: AssignmentExpression[10,17] operator="="
          left: Identifier[10,13] name="sum"
          right: Identifier[16,17] name="v"
      alternate: ArrowFunctionExpression[21,27] expression
        params: Identifier[21,22] name="v"
        body: Literal[26,27] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
0 ? (v) => sum = v : (v) => 0;
```

## prints {"mode":"minify"}: code

```
0?v=>sum=v:v=>0;
```

## prints {"mode":"copy"}: code

```
0 ? v => (sum = v) : v => 0;

```
