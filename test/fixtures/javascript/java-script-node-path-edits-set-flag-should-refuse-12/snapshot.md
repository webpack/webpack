## tokenizes: tokens

```
([0,1] {[1,2] name[2,5] name[6,7] ([7,8] )[8,9] {[9,10] }[10,11] }[11,12] )[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: ObjectExpression[1,12]
      properties: Property[2,11] kind="get"
        key: Identifier[6,7] name="a"
        value: FunctionExpression[7,11]
          body: BlockStatement[9,11]
```

## prints {"mode":"beautify"}: code

```
({ get a() {} });
```

## prints {"mode":"minify"}: code

```
({get a(){}});
```

## prints {"mode":"copy"}: code

```
({get a(){}});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionExpression"],"exit":false,"at":[{"type":"FunctionExpression","do":"setFlag","args":[{"Flag":"async"},true]}]}}: code

```
({get a(){}});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["FunctionExpression"],"exit":false,"at":[{"type":"FunctionExpression","do":"setFlag","args":[{"Flag":"async"},true]}]}}: visits

```
FunctionExpression[7,11] !setFlag: javascript syntax: a FunctionExpression's async cannot be set: a get is a plain function
```
