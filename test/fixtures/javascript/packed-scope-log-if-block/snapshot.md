## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] name[10,11] ([11,12] )[12,13] ;[13,14] }[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: IfStatement[0,16]
    test: Identifier[4,5] name="c"
    consequent: BlockStatement[7,16]
      body: ExpressionStatement[10,14]
        expression: CallExpression[10,13]
          callee: Identifier[10,11] name="d"
```

## prints {"mode":"beautify"}: code

```
if (c) {
  d();
}
```

## prints {"mode":"minify"}: code

```
if(c){d()}
```

## prints {"mode":"copy"}: code

```
if (c) {
	d();
}

```
