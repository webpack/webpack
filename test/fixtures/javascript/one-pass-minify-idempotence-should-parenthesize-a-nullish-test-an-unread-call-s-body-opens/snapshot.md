## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] ([14,15] function[15,23] ([23,24] )[24,25] {[25,26] if[26,28] ([28,29] name[29,30] ??[30,32] name[32,33] )[33,34] return[34,40] ;[40,41] name[41,42] ([42,43] )[43,44] }[44,45] )[45,46] ([46,47] )[47,48] }[48,49] name[49,50] ([50,51] num[51,52] )[52,53] ;[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,10] name="g"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,49]
      body: ExpressionStatement[14,48]
        expression: CallExpression[14,48]
          callee: FunctionExpression[15,45]
            body: BlockStatement[25,45]
              body[0]: IfStatement[26,41]
                test: LogicalExpression[29,33] operator="??"
                  left: Identifier[29,30] name="a"
                  right: Identifier[32,33] name="c"
                consequent: ReturnStatement[34,41]
              body[1]: ExpressionStatement[41,44]
                expression: CallExpression[41,44]
                  callee: Identifier[41,42] name="b"
  body[1]: ExpressionStatement[49,54]
    expression: CallExpression[49,53]
      callee: Identifier[49,50] name="g"
      arguments: Literal[51,52] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function g(a) {
  (
    function () {
      if (a ?? c) return;
      b();
    }
  )();
}
g(0);
```

## prints {"mode":"minify"}: code

```
function g(a){(function(){if(a??c)return;b()})()}g(0);
```

## prints {"mode":"copy"}: code

```
function g(a){(function(){if(a??c)return;b()})()}g(0);
```
