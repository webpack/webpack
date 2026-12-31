## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] if[9,11] ([12,13] name[13,14] )[14,15] switch[16,22] ([23,24] name[24,25] )[25,26] {[27,28] case[29,33] num[34,35] :[35,36] switch[37,43] ([44,45] name[45,46] )[46,47] {[48,49] case[50,54] num[55,56] :[56,57] name[58,61] ([61,62] )[62,63] }[63,64] }[64,65] ;[65,66] name[67,68] ([68,69] )[69,70] }[71,72] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body: IfStatement[0,72]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[7,72]
      body[0]: IfStatement[9,65]
        test: Identifier[13,14] name="c"
        consequent: SwitchStatement[16,65]
          discriminant: Identifier[24,25] name="b"
          cases: SwitchCase[29,64]
            test: Literal[34,35] value=2 raw="2"
            consequent: SwitchStatement[37,64]
              discriminant: Identifier[45,46] name="a"
              cases: SwitchCase[50,63]
                test: Literal[55,56] value=2 raw="2"
                consequent: ExpressionStatement[58,63]
                  expression: CallExpression[58,63]
                    callee: Identifier[58,61] name="foo"
      body[1]: EmptyStatement[65,66]
      body[2]: ExpressionStatement[67,70]
        expression: CallExpression[67,70]
          callee: Identifier[67,68] name="b"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  if (c) switch (b) {
    case 2:
      switch (a) {
        case 2:
          foo();
      }
  }
  b();
}
```

## prints {"mode":"minify"}: code

```
if(a){if(c)switch(b){case 2:switch(a){case 2:foo()}}b()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(a)c&&b===2&&a===2&&foo(),b();
```

## prints {"mode":"copy"}: code

```
if (a) { if (c) switch (b) { case 2: switch (a) { case 2: foo()}}; b() }
```
