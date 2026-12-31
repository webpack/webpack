## tokenizes: tokens

```
switch[0,6] ([6,7] name[7,8] ([8,9] )[9,10] )[10,11] {[11,12] default[12,19] :[19,20] name[20,21] ([21,22] )[22,23] ;[23,24] break[24,29] ;[29,30] function[30,38] name[39,40] ([40,41] )[41,42] {[42,43] }[43,44] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: SwitchStatement[0,45]
    discriminant: CallExpression[7,10]
      callee: Identifier[7,8] name="x"
    cases: SwitchCase[12,44]
      consequent[0]: ExpressionStatement[20,24]
        expression: CallExpression[20,23]
          callee: Identifier[20,21] name="g"
      consequent[1]: BreakStatement[24,30]
      consequent[2]: FunctionDeclaration[30,44]
        id: Identifier[39,40] name="q"
        body: BlockStatement[42,44]
```

## prints {"mode":"beautify"}: code

```
switch (x()) {
  default:
    g();
    break;
    function q() {}
}
```

## prints {"mode":"minify"}: code

```
switch(x()){default:g();break;function q(){}}
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
switch(x()){default:g();break;function q(){}}
```

## prints {"mode":"copy"}: code

```
switch(x()){default:g();break;function q(){}}
```
