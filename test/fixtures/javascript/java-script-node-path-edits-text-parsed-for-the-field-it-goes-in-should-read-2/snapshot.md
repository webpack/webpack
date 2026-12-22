## tokenizes: tokens

```
name[0,1] =[1,2] num[2,3] *[3,4] name[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: AssignmentExpression[0,5] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[2,5] operator="*"
        left: Literal[2,3] value=2 raw="2"
        right: Identifier[4,5] name="y"
```

## prints {"mode":"beautify"}: code

```
x = 2 * y;
```

## prints {"mode":"minify"}: code

```
x=2*y;
```

## prints {"mode":"copy"}: code

```
x=2*y;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"y","do":"replace","with":"a + b"}]}}: code

```
x=2*(a+b);
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"y","do":"replace","with":"a + b"}]}}: visits

```
Identifier[0,1]
Identifier[4,5] !replace
Identifier[4,4]
Identifier[4,4]
```
