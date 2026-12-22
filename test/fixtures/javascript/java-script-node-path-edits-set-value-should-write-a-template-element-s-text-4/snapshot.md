## tokenizes: tokens

```
`[0,1] template[1,2] `[2,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: TemplateLiteral[0,3]
      quasis: TemplateElement[1,2] value={"raw":"a","cooked":"a"} tail
```

## prints {"mode":"beautify"}: code

```
`a`;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["TemplateElement"],"exit":false,"at":[{"type":"TemplateElement","do":"setValue","args":[1]}]}}: visits

```
TemplateElement[1,2] !setValue: javascript syntax: a TemplateElement's value is its text, or `{ raw, cooked }`
```
