## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] {[5,6] name[6,7] :[7,8] {[8,9] }[9,10] name[10,11] ([11,12] )[12,13] }[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: IfStatement[0,14]
    test: Identifier[3,4] name="a"
    consequent: BlockStatement[5,14]
      body[0]: LabeledStatement[6,10]
        label: Identifier[6,7] name="L"
        body: BlockStatement[8,10]
      body[1]: ExpressionStatement[10,13]
        expression: CallExpression[10,13]
          callee: Identifier[10,11] name="b"
```

## prints {"mode":"beautify"}: code

```
if (a) {
  L: {}
  b();
}
```

## prints {"mode":"minify"}: code

```
if(a){L:{}b()}
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":{}}: code

```
if(a){a:;b()}
```

## prints {"mode":"copy"}: code

```
if(a){L:{}b()}
```
