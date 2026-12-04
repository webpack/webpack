## tokenizes: tokens

```
name[0,1] ([1,2] string[2,5|3,4]="é" )[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: CallExpression[0,6]
      callee: Identifier[0,1] name="g"
      arguments: Literal[2,5] value="é" raw="\"é\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
g("é");
```

## prints {"mode":"minify","compress":{},"mangle":{},"format":{"asciiOnly":true}}: code

```
g("\xe9");
```

## prints {"mode":"minify","compress":{},"mangle":{},"format":{"ascii_only":true}}: code

```
g("\xe9");
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
g("é");
```

## prints {"mode":"minify","format":{"ascii_only":true}}: code

```
g("\xe9");
```

## prints {"mode":"minify","compress":{},"mangle":{},"format":{"asciiOnly":false,"ascii_only":true}}: code

```
g("é");
```

## prints {"mode":"minify","compress":{},"output":{"ascii_only":true}}: code

```
g("\xe9");
```
