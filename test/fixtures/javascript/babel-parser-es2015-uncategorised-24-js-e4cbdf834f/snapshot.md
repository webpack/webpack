## tokenizes: tokens

```
`[0,1] template[1,25]="BBBu0A" `[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExpressionStatement[0,26]
    expression: TemplateLiteral[0,26]
      quasis: TemplateElement[1,25] value={"raw":"\\u{000042}\\u0042\\x42u0\\A","cooked":"BBBu0A"} tail
```

## prints {"mode":"beautify"}: code

```
`\u{000042}\u0042\x42u0\A`;
```

## prints {"mode":"copy"}: code

```
`\u{000042}\u0042\x42u0\A`
```

## prints {"mode":"minify"}: code

```
`BBBu0A`;
```
