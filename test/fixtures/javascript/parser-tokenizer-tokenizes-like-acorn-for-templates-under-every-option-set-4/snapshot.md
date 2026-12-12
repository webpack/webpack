## tokenizes: tokens

```
`[0,1] template[1,9]="abc" `[9,10] name[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: TemplateLiteral[0,10]
      quasis: TemplateElement[1,9] value={"raw":"a\\\nb\\\nc","cooked":"abc"} tail
  body[1]: ExpressionStatement[11,12]
    expression: Identifier[11,12] name="x"
```

## prints {"mode":"beautify"}: code

```
`abc`;
x;
```

## prints {"mode":"minify"}: code

```
`abc`;x;
```

## prints {"mode":"copy"}: code

```
"`a\\\r\nb\\\nc`\nx"
```
