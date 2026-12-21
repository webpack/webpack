## tokenizes: tokens

```
([0,1] {[1,2] string[2,5|3,4]="a" :[5,6] num[6,7] }[7,8] )[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: ObjectExpression[1,8]
      properties: Property[2,7] kind="init"
        key: Literal[2,5] value="a" raw="\"a\""
        value: Literal[6,7] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
({ a: 1 });
```

## prints {"mode":"minify"}: code

```
({a:1});
```

## prints {"mode":"copy"}: code

```
({"a":1});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[{"regexp":"a"}]}]}}: code

```
({a:/a/});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[{"regexp":"a"}]}]}}: visits

```
Literal[2,5] !setValue: javascript syntax: a key that is not computed is a string or a number, not /a/
Literal[6,7] !setValue
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","source":"\"a\"","do":"setValue","args":[2]}]}}: code

```
({2:1});
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","source":"\"a\"","do":"setValue","args":[2]}]}}: visits

```
Literal[2,5] !setValue
Literal[6,7]
```
