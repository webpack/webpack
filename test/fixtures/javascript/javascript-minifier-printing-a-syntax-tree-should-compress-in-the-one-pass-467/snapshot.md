## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] )[8,9] {[9,10] case[10,14] num[15,16] :[16,17] switch[17,23] ([23,24] name[24,25] )[25,26] {[26,27] case[27,31] num[32,33] :[33,34] name[34,37] ([37,38] )[38,39] ;[39,40] break[40,45] ;[45,46] case[46,50] num[51,52] :[52,53] name[53,54] ([54,55] )[55,56] }[56,57] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: SwitchStatement[0,58]
    discriminant: Identifier[7,8] name="b"
    cases: SwitchCase[10,57]
      test: Literal[15,16] value=2 raw="2"
      consequent: SwitchStatement[17,57]
        discriminant: Identifier[24,25] name="a"
        cases[0]: SwitchCase[27,46]
          test: Literal[32,33] value=2 raw="2"
          consequent[0]: ExpressionStatement[34,40]
            expression: CallExpression[34,39]
              callee: Identifier[34,37] name="foo"
          consequent[1]: BreakStatement[40,46]
        cases[1]: SwitchCase[46,56]
          test: Literal[51,52] value=3 raw="3"
          consequent: ExpressionStatement[53,56]
            expression: CallExpression[53,56]
              callee: Identifier[53,54] name="g"
```

## prints {"mode":"beautify"}: code

```
switch (b) {
  case 2:
    switch (a) {
      case 2:
        foo();
        break;
      case 3:
        g();
    }
}
```

## prints {"mode":"minify"}: code

```
switch(b){case 2:switch(a){case 2:foo();break;case 3:g()}}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
if(b===2)switch(a){case 2:foo();break;case 3:g()}
```

## prints {"mode":"copy"}: code

```
switch(b){case 2:switch(a){case 2:foo();break;case 3:g()}}
```
