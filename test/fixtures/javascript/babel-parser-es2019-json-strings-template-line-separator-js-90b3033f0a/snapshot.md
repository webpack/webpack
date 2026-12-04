## tokenizes: tokens

```
([0,1] `[1,2] template[2,14] `[14,15] )[15,16] ;[16,17] comment[18,101|20,101|18,20]// end=102
```

## parses: tree

```
Program[0,102] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: TemplateLiteral[1,15]
      quasis: TemplateElement[2,14] value={"raw":"before after","cooked":"before after"} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
`before\u2028after`;
```
