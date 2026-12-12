## tokenizes: tokens

```
function[0,8] *[9,10] name[10,12] ([12,13] )[13,14] {[15,16] name[19,24] regexp[25,31|26,29|30,31]=/ 1 /g name[34,39] regexp[42,48|43,46|47,48]=/ 1 /g }[49,50] function[51,59] *[60,61] name[61,63] ([63,64] )[64,65] {[66,67] name[70,75] regexp[76,82|77,80|81,82]=/=2 /i name[85,90] regexp[93,99|94,97|98,99]=/=2 /i }[100,101] end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body[0]: FunctionDeclaration[0,50] generator
    id: Identifier[10,12] name="f1"
    body: BlockStatement[15,50]
      body[0]: ExpressionStatement[19,31]
        expression: YieldExpression[19,31]
          argument: Literal[25,31] raw="/ 1 /g"
      body[1]: ExpressionStatement[34,39]
        expression: YieldExpression[34,39]
      body[2]: ExpressionStatement[42,48]
        expression: Literal[42,48] raw="/ 1 /g"
  body[1]: FunctionDeclaration[51,101] generator
    id: Identifier[61,63] name="f2"
    body: BlockStatement[66,101]
      body[0]: ExpressionStatement[70,82]
        expression: YieldExpression[70,82]
          argument: Literal[76,82] raw="/=2 /i"
      body[1]: ExpressionStatement[85,90]
        expression: YieldExpression[85,90]
      body[2]: ExpressionStatement[93,99]
        expression: Literal[93,99] raw="/=2 /i"
```

## prints {"mode":"beautify"}: code

```
function* f1() {
  yield / 1 /g;
  yield;
  / 1 /g;
}
function* f2() {
  yield /=2 /i;
  yield;
  /=2 /i;
}
```

## prints {"mode":"minify"}: code

```
function*f1(){yield/ 1 /g;yield;/ 1 /g}function*f2(){yield/=2 /i;yield;/=2 /i}
```

## prints {"mode":"copy"}: code

```
function *f1() {
  yield / 1 /g
  yield
  / 1 /g
}
function *f2() {
  yield /=2 /i
  yield
  /=2 /i
}

```
