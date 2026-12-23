## tokenizes: tokens

```
num[0,1] ;[1,2] end=2
```

## parses: tree

```
Program[0,2] sourceType="module"
  body: ExpressionStatement[0,2]
    expression: Literal[0,1] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
1;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[{"bigint":"-1"}]}]}}: visits

```
Literal[0,1] !setValue: javascript syntax: a Literal holds no negative bigint; replace it with an expression
```
