## tokenizes: tokens

```
([0,1] {[1,2] name[2,5] name[6,7] ([7,8] )[8,9] {[9,10] name[10,11] }[11,12] }[12,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ObjectExpression[1,13]
      properties: Property[2,12] kind="get"
        key: Identifier[6,7] name="m"
        value: FunctionExpression[7,12]
          body: BlockStatement[9,12]
            body: ExpressionStatement[10,11]
              expression: Identifier[10,11] name="a"
```

## prints {"mode":"beautify"}: code

```
(
  {
    get m() {
      a;
    }
  }
);
```

## prints {"mode":"minify"}: code

```
({get m(){a}});
```

## prints {"mode":"copy"}: code

```
({get m(){a}});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"replace","with":"super.x"}]}}: code

```
({get m(){super.x}});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"replace","with":"super.x"}]}}: visits

```
Identifier[6,7]
Identifier[10,11] !replace
Identifier[10,10]
```
