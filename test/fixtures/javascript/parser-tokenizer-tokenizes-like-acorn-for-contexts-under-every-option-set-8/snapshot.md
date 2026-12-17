## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] return[15,21] function[22,30] ([31,32] )[32,33] {[34,35] }[35,36] /[37,38] num[39,40] ;[40,41] return[42,48] function[49,57] name[58,59] ([59,60] )[60,61] {[62,63] }[63,64] regexp[65,69|66,68]=/re/ }[70,71] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body: FunctionDeclaration[0,71]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,71]
      body[0]: ReturnStatement[15,41]
        argument: BinaryExpression[22,40] operator="/"
          left: FunctionExpression[22,36]
            body: BlockStatement[34,36]
          right: Literal[39,40] value=2 raw="2"
      body[1]: ReturnStatement[42,48]
      body[2]: FunctionDeclaration[49,64]
        id: Identifier[58,59] name="g"
        body: BlockStatement[62,64]
      body[3]: ExpressionStatement[65,69]
        expression: Literal[65,69] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return function () {} / 2;
  return;
  function g() {}
  /re/;
}
```

## prints {"mode":"minify"}: code

```
function f(){return function(){}/2;return;function g(){}/re/}
```

## prints {"mode":"copy"}: code

```
function f() { return function () {} / 2; return
function g() {} /re/ }
```
