## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] `[5,6] template[6,7] `[7,8] `[9,10] template[10,11] `[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: TaggedTemplateExpression[4,12]
        tag: TaggedTemplateExpression[4,8]
          tag: Identifier[4,5] name="a"
          quasi: TemplateLiteral[5,8]
            quasis: TemplateElement[6,7] value={"raw":"b","cooked":"b"} tail
        quasi: TemplateLiteral[9,12]
          quasis: TemplateElement[10,11] value={"raw":"c","cooked":"c"} tail
```

## prints {"mode":"beautify"}: code

```
x = a`b``c`;
```

## prints {"mode":"minify"}: code

```
x=a`b``c`;
```

## prints {"mode":"copy"}: code

```
x = a`b`
`c`
```
