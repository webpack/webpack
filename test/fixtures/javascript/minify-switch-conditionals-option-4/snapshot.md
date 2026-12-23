## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,11] )[11,12] {[13,14] default[25,32] :[32,33] name[46,51] ([51,52] )[52,53] ;[53,54] case[65,69] string[70,75|71,74]="bar" :[75,76] name[89,92] ([92,93] )[93,94] ;[94,95] }[104,105] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body: SwitchStatement[0,105]
    discriminant: Identifier[8,11] name="foo"
    cases[0]: SwitchCase[25,54]
      consequent: ExpressionStatement[46,54]
        expression: CallExpression[46,53]
          callee: Identifier[46,51] name="other"
    cases[1]: SwitchCase[65,95]
      test: Literal[70,75] value="bar" raw="'bar'"
      consequent: ExpressionStatement[89,95]
        expression: CallExpression[89,94]
          callee: Identifier[89,92] name="bar"
```

## prints {"mode":"beautify"}: code

```
switch (foo) {
  default:
  other();
  case "bar":
  bar();
}
```

## prints {"mode":"minify"}: code

```
switch(foo){default:other();case"bar":bar()}
```

## prints {"compress":{"defaults":false,"dead_code":true,"switches":true},"mangle":false,"mode":"minify"}: code

```
if(foo!=="bar")other();bar();
```

## prints {"mode":"copy"}: code

```
switch (foo) {
          default:
            other();
          case 'bar':
            bar();
        }

```

## prints {"mode":"minify","compress":{"defaults":false,"dead_code":true,"switches":true,"evaluate":false},"mangle":false}: code

```
if(foo!=="bar")other();bar();
```
