## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] name[21,22] )[22,23] {[23,24] case[24,28] num[29,30] :[30,31] default[31,38] :[38,39] name[39,40] ([40,41] )[41,42] }[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="v"
    body: BlockStatement[13,44]
      body: SwitchStatement[14,43]
        discriminant: Identifier[21,22] name="v"
        cases[0]: SwitchCase[24,31]
          test: Literal[29,30] value=1 raw="1"
        cases[1]: SwitchCase[31,42]
          consequent: ExpressionStatement[39,42]
            expression: CallExpression[39,42]
              callee: Identifier[39,40] name="g"
```

## prints {"mode":"beautify"}: code

```
function f(v) {
  switch (v) {
    case 1:
    default:
      g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(v){switch(v){case 1:default:g()}}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
function f(v){g()}
```

## prints {"mode":"copy"}: code

```
function f(v){switch(v){case 1:default:g()}}
```
