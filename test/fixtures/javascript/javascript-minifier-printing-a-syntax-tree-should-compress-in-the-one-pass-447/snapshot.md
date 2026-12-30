## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] switch[13,19] ([19,20] +/-[20,21] name[21,22] )[22,23] {[23,24] case[24,28] typeof[29,35] name[36,37] :[37,38] name[38,39] ([39,40] )[40,41] }[41,42] }[42,43] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,43]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,43]
      body: SwitchStatement[13,42]
        discriminant: UnaryExpression[20,22] prefix operator="-"
          argument: Identifier[21,22] name="x"
        cases: SwitchCase[24,41]
          test: UnaryExpression[29,37] prefix operator="typeof"
            argument: Identifier[36,37] name="y"
          consequent: ExpressionStatement[38,41]
            expression: CallExpression[38,41]
              callee: Identifier[38,39] name="g"
```

## prints {"mode":"beautify"}: code

```
function f() {
  switch (-x) {
    case typeof y:
      g();
  }
}
```

## prints {"mode":"minify"}: code

```
function f(){switch(-x){case typeof y:g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){-x===typeof y&&g()}
```

## prints {"mode":"copy"}: code

```
function f(){switch(-x){case typeof y:g()}}
```
