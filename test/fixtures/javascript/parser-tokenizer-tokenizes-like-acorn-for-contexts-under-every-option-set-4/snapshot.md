## tokenizes: tokens

```
name[0,1] =[2,3] function[4,12] ([13,14] )[14,15] {[16,17] }[17,18] /[19,20] num[21,22] ;[22,23] function[24,32] name[33,34] ([34,35] )[35,36] {[37,38] }[38,39] regexp[40,44|41,43]=/re/ end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,22] operator="/"
        left: FunctionExpression[4,18]
          body: BlockStatement[16,18]
        right: Literal[21,22] value=2 raw="2"
  body[1]: FunctionDeclaration[24,39]
    id: Identifier[33,34] name="f"
    body: BlockStatement[37,39]
  body[2]: ExpressionStatement[40,44]
    expression: Literal[40,44] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
x = function () {} / 2;
function f() {}
/re/;
```

## prints {"mode":"minify"}: code

```
x=function(){}/2;function f(){}/re/;
```

## prints {"mode":"copy"}: code

```
x = function () {} / 2; function f() {} /re/
```
