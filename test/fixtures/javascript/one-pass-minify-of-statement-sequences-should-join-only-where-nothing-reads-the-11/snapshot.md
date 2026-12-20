## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[13,19] ([19,20] function[20,28] ([28,29] name[29,30] )[30,31] {[31,32] return[32,38] num[39,40] }[40,41] )[41,42] ([42,43] ...[43,46] name[46,47] )[47,48] ?[48,49] name[49,50] :[50,51] name[51,52] }[52,53] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: FunctionDeclaration[0,53]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,53]
      body: ReturnStatement[13,52]
        argument: ConditionalExpression[19,52]
          test: CallExpression[19,48]
            callee: FunctionExpression[20,41]
              params: Identifier[29,30] name="x"
              body: BlockStatement[31,41]
                body: ReturnStatement[32,40]
                  argument: Literal[39,40] value=1 raw="1"
            arguments: SpreadElement[43,47]
              argument: Identifier[46,47] name="a"
          consequent: Identifier[49,50] name="c"
          alternate: Identifier[51,52] name="d"
```

## prints {"mode":"beautify"}: code

```
function f() {
  return function (x) {
    return 1;
  }(...a) ? c : d;
}
```

## prints {"mode":"minify"}: code

```
function f(){return function(x){return 1}(...a)?c:d}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){return function(){return 1}(...a)?c:d}
```

## prints {"mode":"copy"}: code

```
function f(){return(function(x){return 1})(...a)?c:d}
```
