## tokenizes: tokens

```
name[0,1] =[2,3] function[4,12] *[12,13] ([14,15] )[15,16] {[17,18] }[18,19] /[20,21] num[22,23] ;[23,24] function[25,33] *[33,34] name[35,36] ([36,37] )[37,38] {[39,40] }[40,41] regexp[42,46|43,45]=/re/ end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: AssignmentExpression[0,23] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,23] operator="/"
        left: FunctionExpression[4,19] generator
          body: BlockStatement[17,19]
        right: Literal[22,23] value=2 raw="2"
  body[1]: FunctionDeclaration[25,41] generator
    id: Identifier[35,36] name="g"
    body: BlockStatement[39,41]
  body[2]: ExpressionStatement[42,46]
    expression: Literal[42,46] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
x = function* () {} / 2;
function* g() {}
/re/;
```

## prints {"mode":"minify"}: code

```
x=function*(){}/2;function*g(){}/re/;
```

## prints {"mode":"copy"}: code

```
x = function* () {} / 2; function* g() {} /re/
```
