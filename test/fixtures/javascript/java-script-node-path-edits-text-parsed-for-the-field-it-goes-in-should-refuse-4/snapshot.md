## tokenizes: tokens

```
`[0,1] template[1,2] ${[2,4] name[4,5] }[5,6] template[6,6] `[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: TemplateLiteral[0,7]
      quasis[0]: TemplateElement[1,2] value={"raw":"a","cooked":"a"}
      quasis[1]: TemplateElement[6,6] value={"raw":"","cooked":""} tail
      expressions: Identifier[4,5] name="b"
```

## prints {"mode":"beautify"}: code

```
`a${b}`;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["TemplateLiteral"],"exit":false,"at":[{"type":"TemplateLiteral","do":"insert","args":[{"Field":"quasis"},"c"]}]}}: visits

```
TemplateLiteral[0,7] !insert: javascript syntax: a TemplateLiteral's quasis takes no text
```
