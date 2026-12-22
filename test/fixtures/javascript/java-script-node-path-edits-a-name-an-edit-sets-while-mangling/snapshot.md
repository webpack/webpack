## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="x"
```

## prints {"mode":"beautify"}: code

```
x();
```

## prints {"mode":"copy"}: code

```
x();

```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setName","args":["z"]}]}}: code

```
z();
```

## prints {"mode":"minify","sourceType":"script","compress":false,"mangle":{},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setName","args":["z"]}]}}: visits

```
Identifier[0,1] !setName
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setName","args":["z"]}]}}: code

```
z();
```

## prints {"mode":"minify","sourceType":"script","compress":{},"mangle":{},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","do":"setName","args":["z"]}]}}: visits

```
Identifier[0,1] !setName
```
