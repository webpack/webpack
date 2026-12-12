## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] name[21,22] ?[22,23] +/-[23,24] num[24,25] :[25,26] +/-[26,27] num[27,28] }[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: FunctionDeclaration[0,29]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="n"
    body: BlockStatement[13,29]
      body: ReturnStatement[14,28]
        argument: ConditionalExpression[21,28]
          test: Identifier[21,22] name="n"
          consequent: UnaryExpression[23,25] prefix operator="-"
            argument: Literal[24,25] value=1 raw="1"
          alternate: UnaryExpression[26,28] prefix operator="-"
            argument: Literal[27,28] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(n) {
  return n ? -1 : -1;
}
```

## prints {"mode":"minify"}: code

```
function f(n){return n?-1:-1}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(n){return-1}
```

## prints {"mode":"copy"}: code

```
function f(n){return n?-1:-1}
```
