## tokenizes: tokens

```
name[0,1] `[1,2] template[2,3] `[3,4] ;[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: TaggedTemplateExpression[0,4]
      tag: Identifier[0,1] name="t"
      quasi: TemplateLiteral[1,4]
        quasis: TemplateElement[2,3] value={"raw":"a","cooked":"a"} tail
```

## prints {"mode":"beautify"}: code

```
t`a`;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["TemplateLiteral"],"exit":false,"at":[{"type":"TemplateLiteral","do":"replace","with":"`b${c}`"}]}}: code

```
t`b${c}`;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["TemplateLiteral"],"exit":false,"at":[{"type":"TemplateLiteral","do":"replace","with":"`b${c}`"}]}}: visits

```
TemplateLiteral[1,4] !replace
TemplateLiteral[1,1]
```
