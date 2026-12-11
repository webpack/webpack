## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] {[21,22] if[22,24] ([24,25] name[25,26] ([26,27] name[27,28] )[28,29] )[29,30] return[30,36] num[37,38] ;[38,39] else[39,43] return[44,50] num[51,52] }[52,53] return[53,59] num[60,61] }[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: FunctionDeclaration[0,62]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,62]
      body[0]: IfStatement[16,53]
        test: Identifier[19,20] name="a"
        consequent: BlockStatement[21,53]
          body: IfStatement[22,52]
            test: CallExpression[25,29]
              callee: Identifier[25,26] name="g"
              arguments: Identifier[27,28] name="b"
            consequent: ReturnStatement[30,39]
              argument: Literal[37,38] value=2 raw="2"
            alternate: ReturnStatement[44,52]
              argument: Literal[51,52] value=2 raw="2"
      body[1]: ReturnStatement[53,61]
        argument: Literal[60,61] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) {
    if (g(b)) return 2; else return 2;
  }
  return 3;
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a){if(g(b))return 2;else return 2}return 3}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(a,b){if(a)return g(b),2;return 3}
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a){if(g(b))return 2;else return 2}return 3}
```
