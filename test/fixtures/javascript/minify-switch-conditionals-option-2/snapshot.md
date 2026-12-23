## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,11] )[11,12] {[13,14] case[25,29] string[30,35|31,34]="bar" :[35,36] name[49,52] ([52,53] )[53,54] ;[54,55] default[66,73] :[73,74] name[87,92] ([92,93] )[93,94] ;[94,95] }[104,105] end=106
```

## parses: tree

```
Program[0,106] sourceType="module"
  body: SwitchStatement[0,105]
    discriminant: Identifier[8,11] name="foo"
    cases[0]: SwitchCase[25,55]
      test: Literal[30,35] value="bar" raw="'bar'"
      consequent: ExpressionStatement[49,55]
        expression: CallExpression[49,54]
          callee: Identifier[49,52] name="bar"
    cases[1]: SwitchCase[66,95]
      consequent: ExpressionStatement[87,95]
        expression: CallExpression[87,94]
          callee: Identifier[87,92] name="other"
```

## prints {"mode":"beautify"}: code

```
switch (foo) {
  case "bar":
  bar();
  default:
  other();
}
```

## prints {"mode":"minify"}: code

```
switch(foo){case"bar":bar();default:other()}
```

## prints {"compress":{"defaults":false,"dead_code":true,"switches":true},"mangle":false,"mode":"minify"}: code

```
if(foo==="bar")bar();other();
```

## prints {"mode":"copy"}: code

```
switch (foo) {
          case 'bar':
            bar();
          default:
            other();
        }

```

## prints {"mode":"minify","compress":{"defaults":false,"dead_code":true,"switches":true,"evaluate":false},"mangle":false}: code

```
if(foo==="bar")bar();other();
```
