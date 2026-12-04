## tokenizes: tokens

```
name[0,1] `[1,2] template[2,2] ${[2,4] name[4,5] }[5,6] template[6,6] `[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: TaggedTemplateExpression[0,7]
      tag: Identifier[0,1] name="f"
      quasi: TemplateLiteral[1,7]
        quasis[0]: TemplateElement[2,2] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[6,6] value={"raw":"","cooked":""} tail
        expressions: Identifier[4,5] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
f`${a}`;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f`${a}`;
```
