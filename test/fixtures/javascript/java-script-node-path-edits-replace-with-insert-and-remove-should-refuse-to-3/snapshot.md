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

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
`a${b}c`;
```
