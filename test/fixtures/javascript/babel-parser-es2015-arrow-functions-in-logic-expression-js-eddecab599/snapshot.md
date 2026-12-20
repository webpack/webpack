## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] }[8,9] )[9,10] ||[11,13] true[14,18] ;[18,19] ([20,21] ([21,22] )[22,23] =>[24,26] {[27,28] }[28,29] )[29,30] ?[31,32] name[33,34] :[35,36] name[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: LogicalExpression[0,18] operator="||"
      left: ArrowFunctionExpression[1,9]
        body: BlockStatement[7,9]
      right: Literal[14,18] value=true raw="true"
  body[1]: ExpressionStatement[20,39]
    expression: ConditionalExpression[20,38]
      test: ArrowFunctionExpression[21,29]
        body: BlockStatement[27,29]
      consequent: Identifier[33,34] name="a"
      alternate: Identifier[37,38] name="b"
```

## prints {"mode":"beautify"}: code

```
(() => {}) || true;
(() => {}) ? a : b;
```

## prints {"mode":"minify"}: code

```
(()=>{})||true;(()=>{})?a:b;
```
