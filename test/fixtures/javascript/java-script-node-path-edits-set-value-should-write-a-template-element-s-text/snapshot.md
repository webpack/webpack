## tokenizes: tokens

```
`[0,1] template[1,2] ${[2,4] name[4,5] }[5,6] template[6,7] `[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: TemplateLiteral[0,8]
      quasis[0]: TemplateElement[1,2] value={"raw":"a","cooked":"a"}
      quasis[1]: TemplateElement[6,7] value={"raw":"c","cooked":"c"} tail
      expressions: Identifier[4,5] name="b"
```

## prints {"mode":"beautify"}: code

```
`a${b}c`;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["TemplateElement"],"exit":false,"at":[{"type":"TemplateElement","index":0,"do":"setValue","args":["x`${y}\\"]}]}}: code

```
`x\`\${y}\\${b}c`;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["TemplateElement"],"exit":false,"at":[{"type":"TemplateElement","index":0,"do":"setValue","args":["x`${y}\\"]}]}}: visits

```
TemplateElement[1,2] !setValue
TemplateElement[6,7]
```

## prints {"mode":"minify","format":{"ecma":2020},"visit":{"fixture":"setTexts"}}: code

```
`\n${b}\n`;
```

## prints {"mode":"minify","format":{"ecma":2020},"visit":{"fixture":"setTexts"}}: visits

```
javascript syntax: "\\n" cooks to "\n"
javascript syntax: "\\u" is no template text
{"raw":"\\n","cooked":"\n"}
javascript syntax: "\\n" cooks to "\n"
javascript syntax: "\\u" is no template text
{"raw":"\\n","cooked":"\n"}
```
