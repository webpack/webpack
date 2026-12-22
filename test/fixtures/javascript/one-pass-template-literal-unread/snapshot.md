## tokenizes: tokens

```
`[0,1] template[1,2] ${[2,4] name[4,5] }[5,6] template[6,6] `[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: TemplateLiteral[0,7]
      quasis[0]: TemplateElement[1,2] value={"raw":"x","cooked":"x"}
      quasis[1]: TemplateElement[6,6] value={"raw":"","cooked":""} tail
      expressions: Identifier[4,5] name="a"
```

## prints {"mode":"beautify"}: code

```
`x${a}`;
```

## prints {"mode":"copy"}: code

```
`x${a}`

```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
`${a}`;
```
