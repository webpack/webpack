## tokenizes: tokens

```
`[0,1] template[1,13]="a\nb\nc\nd e f" `[13,14] name[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: TemplateLiteral[0,14]
      quasis: TemplateElement[1,13] value={"raw":"a\nb\nc\nd e f","cooked":"a\nb\nc\nd e f"} tail
  body[1]: ExpressionStatement[15,16]
    expression: Identifier[15,16] name="x"
```

## prints {"mode":"beautify"}: code

```
`a\nb\nc\nd\u2028e\u2029f`;
x;
```

## prints {"mode":"minify"}: code

```
`a\nb\nc\nd\u2028e\u2029f`;x;
```

## prints {"mode":"copy"}: code

```
"`a\r\nb\rc\nd e f`\nx"
```
