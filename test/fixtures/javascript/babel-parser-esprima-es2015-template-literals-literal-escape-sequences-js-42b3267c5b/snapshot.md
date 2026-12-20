## tokenizes: tokens

```
`[0,1] template[1,34]="\\u{000042}\\u0042\\x42\\u0\\A\\0" `[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: TemplateLiteral[0,35]
      quasis: TemplateElement[1,34] value={"raw":"\\\\u{000042}\\\\u0042\\\\x42\\\\u0\\\\A\\\\0","cooked":"\\u{000042}\\u0042\\x42\\u0\\A\\0"} tail
```

## prints {"mode":"beautify"}: code

```
`\\u{000042}\\u0042\\x42\\u0\\A\\0`;
```

## prints {"mode":"copy"}: code

```
`\\u{000042}\\u0042\\x42\\u0\\A\\0`

```
