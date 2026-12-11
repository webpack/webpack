## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ??[6,8] `[9,10] template[10,11] `[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: LogicalExpression[4,12] operator="??"
        left: Identifier[4,5] name="a"
        right: TemplateLiteral[9,12]
          quasis: TemplateElement[10,11] value={"raw":"b","cooked":"b"} tail
```

## prints {"mode":"beautify"}: code

```
x = a ?? `b`;
```

## prints {"mode":"minify"}: code

```
x=a??`b`;
```

## prints {"mode":"copy"}: code

```
x = a ?? `b`
```
