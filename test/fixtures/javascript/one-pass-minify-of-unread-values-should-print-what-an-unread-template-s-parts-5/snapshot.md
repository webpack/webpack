## tokenizes: tokens

```
`[0,1] template[1,2] ${[2,4] num[4,5] }[5,6] template[6,6] ${[6,8] num[8,9] }[9,10] template[10,10] `[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: TemplateLiteral[0,11]
      quasis[0]: TemplateElement[1,2] value={"raw":"a","cooked":"a"}
      quasis[1]: TemplateElement[6,6] value={"raw":"","cooked":""}
      quasis[2]: TemplateElement[10,10] value={"raw":"","cooked":""} tail
      expressions[0]: Literal[4,5] value=1 raw="1"
      expressions[1]: Literal[8,9] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
`a${1}${2}`;
```

## prints {"mode":"copy"}: code

```
`a${1}${2}`
```
