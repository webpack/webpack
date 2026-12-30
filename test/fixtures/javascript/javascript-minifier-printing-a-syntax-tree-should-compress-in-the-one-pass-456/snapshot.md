## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] switch[14,20] ([20,21] name[21,22] )[22,23] {[23,24] case[24,28] num[29,30] :[30,31] name[31,32] ([32,33] )[33,34] }[34,35] return[35,41] name[42,43] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,44]
      body[0]: SwitchStatement[14,35]
        discriminant: Identifier[21,22] name="x"
        cases: SwitchCase[24,34]
          test: Literal[29,30] value=1 raw="1"
          consequent: ExpressionStatement[31,34]
            expression: CallExpression[31,34]
              callee: Identifier[31,32] name="g"
      body[1]: ReturnStatement[35,43]
        argument: Identifier[42,43] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  switch (x) {
    case 1:
      g();
  }
  return x;
}
```

## prints {"mode":"minify"}: code

```
function f(x){switch(x){case 1:g()}return x}
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":{"toplevel":false}}: code

```
function f(c){return c===1&&g(),c}
```

## prints {"mode":"copy"}: code

```
function f(x){switch(x){case 1:g()}return x}
```
