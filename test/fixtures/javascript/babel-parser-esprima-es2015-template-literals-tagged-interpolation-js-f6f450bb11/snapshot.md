## tokenizes: tokens

```
name[0,3] `[3,4] template[4,10] ${[10,12] name[12,16] }[16,17] template[17,17] `[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: TaggedTemplateExpression[0,18]
      tag: Identifier[0,3] name="raw"
      quasi: TemplateLiteral[3,18]
        quasis[0]: TemplateElement[4,10] value={"raw":"hello ","cooked":"hello "}
        quasis[1]: TemplateElement[17,17] value={"raw":"","cooked":""} tail
        expressions: Identifier[12,16] name="name"
```

## prints {"mode":"beautify"}: code

```
raw`hello ${name}`;
```

## prints {"mode":"copy"}: code

```
raw`hello ${name}`

```
