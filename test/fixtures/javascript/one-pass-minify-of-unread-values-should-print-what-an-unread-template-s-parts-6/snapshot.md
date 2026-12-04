## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] name[3,4] ([4,5] )[5,6] }[6,7] template[7,7] `[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: TemplateLiteral[0,8]
      quasis[0]: TemplateElement[1,1] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[7,7] value={"raw":"","cooked":""} tail
      expressions: CallExpression[3,6]
        callee: Identifier[3,4] name="f"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
`${f()}`;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
`${f()}`;
```
