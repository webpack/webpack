## tokenizes: tokens

```
name[0,1] `[1,2] template[2,2] ${[2,4] name[4,5] }[6,7] template[7,7] `[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: TaggedTemplateExpression[0,8]
      tag: Identifier[0,1] name="f"
      quasi: TemplateLiteral[1,8]
        quasis[0]: TemplateElement[2,2] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[7,7] value={"raw":"","cooked":""} tail
        expressions: Identifier[4,5] name="a"
```

## prints {"mode":"beautify"}: code

```
f`${a}`;
```

## prints {"mode":"copy"}: code

```
f`${a
}`;
```
