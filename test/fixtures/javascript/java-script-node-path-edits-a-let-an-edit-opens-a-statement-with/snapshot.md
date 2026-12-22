## tokenizes: tokens

```
name[0,1] [[1,2] num[2,3] ][3,4] =[5,6] num[7,8] ;[8,9] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: MemberExpression[0,4] computed
        object: Identifier[0,1] name="a"
        property: Literal[2,3] value=0 raw="0"
      right: Literal[7,8] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a[0] = 1;
```

## prints {"mode":"minify"}: code

```
a[0]=1;
```

## prints {"mode":"copy"}: code

```
a[0] = 1;

```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"replace","with":"let"}]}}: code

```
(let)[0]=1;
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"replace","with":"let"}]}}: visits

```
Identifier[0,1] !replace
Identifier[0,0]
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setName","args":["let"]}]}}: code

```
(let)[0]=1;
```

## prints {"mode":"minify","sourceType":"script","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setName","args":["let"]}]}}: visits

```
Identifier[0,1] !setName
```
