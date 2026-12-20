## tokenizes: tokens

```
`[0,1] template[1,7]="a\nb\nc" `[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: TemplateLiteral[0,8]
      quasis: TemplateElement[1,7] value={"raw":"a\nb\nc","cooked":"a\nb\nc"} tail
```

## prints {"mode":"beautify"}: code

```
`a
b
c`;
```

## prints {"mode":"copy"}: code

```
`a\r
b\rc`;
```

## prints {"mode":"minify"}: code

```
`a\nb\nc`;
```
