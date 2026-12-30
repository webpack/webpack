## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] switch[21,27] ([28,29] name[29,30] )[30,31] {[32,33] case[34,38] num[39,40] :[40,41] name[42,45] ([45,46] )[46,47] }[47,48] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: SwitchStatement[0,49]
    discriminant: Identifier[8,9] name="b"
    cases: SwitchCase[13,48]
      test: Literal[18,19] value=2 raw="2"
      consequent: SwitchStatement[21,48]
        discriminant: Identifier[29,30] name="a"
        cases: SwitchCase[34,47]
          test: Literal[39,40] value=2 raw="2"
          consequent: ExpressionStatement[42,47]
            expression: CallExpression[42,47]
              callee: Identifier[42,45] name="foo"
```

## prints {"mode":"beautify"}: code

```
switch (b) {
  case 2:
    switch (a) {
      case 2:
        foo();
    }
}
```

## prints {"mode":"minify"}: code

```
switch(b){case 2:switch(a){case 2:foo()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
b===2&&a===2&&foo();
```

## prints {"mode":"copy"}: code

```
switch (b) { case 2: switch (a) { case 2: foo()}}
```
