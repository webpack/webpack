## tokenizes: tokens

```
new[0,3] name[4,7] `[7,8] template[8,10] `[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: NewExpression[0,11]
      callee: TaggedTemplateExpression[4,11]
        tag: Identifier[4,7] name="raw"
        quasi: TemplateLiteral[7,11]
          quasis: TemplateElement[8,10] value={"raw":"42","cooked":"42"} tail
```

## prints {"mode":"beautify"}: code

```
new (raw`42`)();
```

## prints {"mode":"minify"}: code

```
new(raw`42`);
```

## prints {"mode":"copy"}: code

```
new raw`42`

```
