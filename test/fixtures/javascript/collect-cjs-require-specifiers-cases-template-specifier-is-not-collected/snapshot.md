## tokenizes: tokens

```
name[0,7] ([7,8] `[8,9] template[9,12] `[12,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[0,7] name="require"
      arguments: TemplateLiteral[8,13]
        quasis: TemplateElement[9,12] value={"raw":"./a","cooked":"./a"} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
require(`./a`);
```
