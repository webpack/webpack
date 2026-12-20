## tokenizes: tokens

```
name[0,6] .[6,7] name[7,10] `[10,11] template[11,58] ${[58,60] name[60,63] }[63,64] template[64,65] `[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body: ExpressionStatement[0,66]
    expression: TaggedTemplateExpression[0,66]
      tag: MemberExpression[0,10]
        object: Identifier[0,6] name="styled"
        property: Identifier[7,10] name="div"
      quasi: TemplateLiteral[10,66]
        quasis[0]: TemplateElement[11,58] value={"raw":"color:red;background: url(http://example.com?q=","cooked":"color:red;background: url(http://example.com?q="}
        quasis[1]: TemplateElement[64,65] value={"raw":")","cooked":")"} tail
        expressions: Identifier[60,63] name="foo"
```

## prints {"mode":"beautify"}: code

```
styled.div`color:red;background: url(http://example.com?q=${foo})`;
```

## prints {"mode":"copy"}: code

```
styled.div`color:red;background: url(http://example.com?q=${foo})`

```
