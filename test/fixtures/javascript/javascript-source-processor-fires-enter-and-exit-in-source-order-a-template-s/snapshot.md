## tokenizes: tokens

```
name[0,1] ([1,2] `[2,3] template[3,4] ${[4,6] name[6,7] }[7,8] template[8,9] `[9,10] ,[10,11] name[12,13] )[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: CallExpression[0,14]
      callee: Identifier[0,1] name="f"
      arguments[0]: TemplateLiteral[2,10]
        quasis[0]: TemplateElement[3,4] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[8,9] value={"raw":"c","cooked":"c"} tail
        expressions: Identifier[6,7] name="b"
      arguments[1]: Identifier[12,13] name="d"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
f(`a${b}c`,d);
```

## parses {"entry":"SourceProcessor","visit":{"types":["CallExpression","TemplateLiteral","Identifier","TemplateElement"],"fields":["source","index"]}}: visits

```
CallExpression[0,14] source="f(`a${b}c`, d)" index=0
Identifier[0,1] source="f" index=0
/Identifier
TemplateLiteral[2,10] source="`a${b}c`" index=1
TemplateElement[3,4] source="a" index=0
/TemplateElement
Identifier[6,7] source="b" index=1
/Identifier
TemplateElement[8,9] source="c" index=2
/TemplateElement
/TemplateLiteral
Identifier[12,13] source="d" index=2
/Identifier
/CallExpression
```
