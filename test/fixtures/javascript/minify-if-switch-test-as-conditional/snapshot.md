## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] switch[7,13] ([14,15] name[15,16] )[16,17] {[18,19] case[21,25] num[26,27] :[27,28] }[29,30] else[31,35] name[36,37] ([37,38] )[38,39] ;[39,40] if[41,43] ([44,45] name[45,46] ==/!=/===/!==[47,50] num[51,52] )[52,53] name[54,55] ([55,56] )[56,57] ;[57,58] if[59,61] ([62,63] name[63,64] ==/!=/===/!==[65,68] num[69,70] )[70,71] name[72,73] ([73,74] )[74,75] ;[75,76] end=77
```

## parses: tree

```
Program[0,77] sourceType="module"
  body[0]: IfStatement[0,40]
    test: Identifier[4,5] name="x"
    consequent: SwitchStatement[7,30]
      discriminant: Identifier[15,16] name="y"
      cases: SwitchCase[21,28]
        test: Literal[26,27] value=1 raw="1"
    alternate: ExpressionStatement[36,40]
      expression: CallExpression[36,39]
        callee: Identifier[36,37] name="z"
  body[1]: IfStatement[41,58]
    test: BinaryExpression[45,52] operator="==="
      left: Identifier[45,46] name="a"
      right: Literal[51,52] value=3 raw="3"
    consequent: ExpressionStatement[54,58]
      expression: CallExpression[54,57]
        callee: Identifier[54,55] name="b"
  body[2]: IfStatement[59,76]
    test: BinaryExpression[63,70] operator="==="
      left: Identifier[63,64] name="a"
      right: Literal[69,70] value=3 raw="3"
    consequent: ExpressionStatement[72,76]
      expression: CallExpression[72,75]
        callee: Identifier[72,73] name="b"
```

## prints {"mode":"beautify"}: code

```
if (x) switch (y) {
  case 1:
} else z();
if (a === 3) b();
if (a === 3) b();
```

## prints {"mode":"minify"}: code

```
if(x)switch(y){case 1:}else z();if(a===3)b();if(a===3)b();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
if(x)y;else z();a===3&&b(),a===3&&b();
```

## prints {"mode":"copy"}: code

```
if (x) switch (y) {
	case 1:
} else z();
if (a === 3) b();
if (a === 3) b();

```
