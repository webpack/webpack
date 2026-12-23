## tokenizes: tokens

```
name[0,1] ;[1,2] string[2,7|3,6]="dev" ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="x"
  body[1]: ExpressionStatement[2,8]
    expression: Literal[2,7] value="dev" raw="\"dev\""
```

## prints {"mode":"beautify"}: code

```
x;
"dev";
```

## prints {"mode":"minify"}: code

```
x;"dev";
```

## prints {"mode":"copy"}: code

```
x;"dev";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":["prod"]}]}}: code

```
x;"prod";
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":["prod"]}]}}: visits

```
Literal[2,7] !setValue
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[1.5]}]}}: code

```
x;1.5;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[1.5]}]}}: visits

```
Literal[2,7] !setValue
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[{"bigint":"10"}]}]}}: code

```
x;10n;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[{"bigint":"10"}]}]}}: visits

```
Literal[2,7] !setValue
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[false]}]}}: code

```
x;false;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[false]}]}}: visits

```
Literal[2,7] !setValue
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[null]}]}}: code

```
x;null;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[null]}]}}: visits

```
Literal[2,7] !setValue
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[{"regexp":"a","flags":"gi"}]}]}}: code

```
x;/a/gi;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Literal"],"exit":false,"at":[{"type":"Literal","do":"setValue","args":[{"regexp":"a","flags":"gi"}]}]}}: visits

```
Literal[2,7] !setValue
```
