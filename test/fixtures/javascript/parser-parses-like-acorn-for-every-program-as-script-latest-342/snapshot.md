## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] `[6,7] template[7,8] `[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: TaggedTemplateExpression[4,9]
        tag: Identifier[4,5] name="a"
        quasi: TemplateLiteral[6,9]
          quasis: TemplateElement[7,8] value={"raw":"b","cooked":"b"} tail
```

## prints {"mode":"beautify"}: code

```
x = a`b`;
```

## prints {"mode":"minify"}: code

```
x=a`b`;
```

## prints {"mode":"copy"}: code

```
x = a
`b`
```
