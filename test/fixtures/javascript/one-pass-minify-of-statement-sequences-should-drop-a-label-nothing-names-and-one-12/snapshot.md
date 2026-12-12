## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] {[5,6] name[6,7] :[7,8] ;[8,9] name[9,10] ([10,11] )[11,12] }[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: IfStatement[0,13]
    test: Identifier[3,4] name="a"
    consequent: BlockStatement[5,13]
      body[0]: LabeledStatement[6,9]
        label: Identifier[6,7] name="a"
        body: EmptyStatement[8,9]
      body[1]: ExpressionStatement[9,12]
        expression: CallExpression[9,12]
          callee: Identifier[9,10] name="b"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  a: ;
  b();
}
```

## prints {"mode":"minify"}: code

```
if(a){a:;b()}
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":{}}: code

```
if(a){a:;b()}
```

## prints {"mode":"copy"}: code

```
if(a){a:;b()}
```
