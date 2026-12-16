## tokenizes: tokens

```
`[0,1] template[1,13]="aABb" `[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: TemplateLiteral[0,14]
      quasis: TemplateElement[1,13] value={"raw":"a\\x41\\u{42}b","cooked":"aABb"} tail
```

## prints {"mode":"beautify"}: code

```
`a\x41\u{42}b`;
```

## prints {"mode":"copy"}: code

```
`a\x41\u{42}b`;
```
