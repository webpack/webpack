## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,11] )[11,12] {[13,14] case[25,29] string[30,35|31,34]="bar" :[35,36] break[49,54] ;[54,55] name[68,71] ([71,72] )[72,73] ;[73,74] default[85,92] :[92,93] name[106,111] ([111,112] )[112,113] ;[113,114] }[123,124] end=125
```

## parses: tree

```
Program[0,125] sourceType="module"
  body: SwitchStatement[0,124]
    discriminant: Identifier[8,11] name="foo"
    cases[0]: SwitchCase[25,74]
      test: Literal[30,35] value="bar" raw="'bar'"
      consequent[0]: BreakStatement[49,55]
      consequent[1]: ExpressionStatement[68,74]
        expression: CallExpression[68,73]
          callee: Identifier[68,71] name="bar"
    cases[1]: SwitchCase[85,114]
      consequent: ExpressionStatement[106,114]
        expression: CallExpression[106,113]
          callee: Identifier[106,111] name="other"
```

## prints {"mode":"beautify"}: code

```
switch (foo) {
  case "bar":
    break;
    bar();
  default:
    other();
}
```

## prints {"mode":"minify"}: code

```
switch(foo){case"bar":break;bar();default:other()}
```

## prints {"compress":{"defaults":false,"dead_code":true,"switches":true},"mangle":false,"mode":"minify"}: code

```
foo!=="bar"&&other();
```

## prints {"mode":"copy"}: code

```
switch (foo) {
          case 'bar':
            break;
            bar();
          default:
            other();
        }

```
