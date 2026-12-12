## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] comment[7,19|9,17|7,9]/* {[20,21] name[22,23] ([23,24] )[24,25] }[26,27] if[28,30] ([31,32] name[32,33] )[33,34] {[35,36] name[37,38] ([38,39] )[39,40] comment[41,52|43,50|41,43]/* }[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: IfStatement[0,27]
    test: Identifier[4,5] name="a"
    consequent: BlockStatement[20,27]
      body: ExpressionStatement[22,25]
        expression: CallExpression[22,25]
          callee: Identifier[22,23] name="b"
  body[1]: IfStatement[28,54]
    test: Identifier[32,33] name="a"
    consequent: BlockStatement[35,54]
      body: ExpressionStatement[37,40]
        expression: CallExpression[37,40]
          callee: Identifier[37,38] name="b"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  b();
}
if (a) {
  b();
}
```

## prints {"mode":"minify"}: code

```
if(a){b()}if(a){b()}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false},"format":{"comments":{"regexp":"before|after"}}}: code

```
if(a)/* before */{b()}if(a){b()/* after */}
```

## prints {"mode":"copy"}: code

```
if (a) /* before */ { b() } if (a) { b() /* after */ }
```
