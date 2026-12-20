## tokenizes: tokens

```
name[0,4] ([4,5] num[5,6] ,[6,7] num[7,8] ,[8,9] num[9,10] )[10,11] name[12,16] ([16,17] num[17,18] ,[18,19] num[19,20] ,[20,21] num[21,22] )[22,23] function[24,32] name[33,34] ([34,35] )[35,36] {[37,38] name[41,45] ([45,46] num[46,47] ,[47,48] num[48,49] ,[49,50] num[50,51] )[51,52] }[53,54] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: CallExpression[0,11]
      callee: Identifier[0,4] name="call"
      arguments[0]: Literal[5,6] value=1 raw="1"
      arguments[1]: Literal[7,8] value=2 raw="2"
      arguments[2]: Literal[9,10] value=3 raw="3"
  body[1]: ExpressionStatement[12,23]
    expression: CallExpression[12,23]
      callee: Identifier[12,16] name="call"
      arguments[0]: Literal[17,18] value=1 raw="1"
      arguments[1]: Literal[19,20] value=2 raw="2"
      arguments[2]: Literal[21,22] value=3 raw="3"
  body[2]: FunctionDeclaration[24,54]
    id: Identifier[33,34] name="f"
    body: BlockStatement[37,54]
      body: ExpressionStatement[41,52]
        expression: CallExpression[41,52]
          callee: Identifier[41,45] name="call"
          arguments[0]: Literal[46,47] value=1 raw="1"
          arguments[1]: Literal[48,49] value=2 raw="2"
          arguments[2]: Literal[50,51] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
call(1, 2, 3);
call(1, 2, 3);
function f() {
  call(1, 2, 3);
}
```

## prints {"mode":"minify"}: code

```
call(1,2,3);call(1,2,3);function f(){call(1,2,3)}
```

## prints {"mode":"copy"}: code

```
call(1,2,3)
call(1,2,3)
function f() {
  call(1,2,3)
}

```
