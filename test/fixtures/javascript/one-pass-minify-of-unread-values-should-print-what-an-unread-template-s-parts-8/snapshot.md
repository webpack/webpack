## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] function[3,11] ([11,12] )[12,13] {[13,14] }[14,15] }[15,16] template[16,16] `[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: TemplateLiteral[0,17]
      quasis[0]: TemplateElement[1,1] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[16,16] value={"raw":"","cooked":""} tail
      expressions: FunctionExpression[3,15]
        body: BlockStatement[13,15]
```

## prints {"mode":"beautify"}: code

```
`${function () {}}`;
```

## prints {"mode":"minify"}: code

```
`${function(){}}`;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
`${function(){}}`;
```

## prints {"mode":"copy"}: code

```
`${function(){}}`
```
