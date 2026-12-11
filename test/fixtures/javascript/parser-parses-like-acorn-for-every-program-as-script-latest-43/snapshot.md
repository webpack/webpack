## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ([6,7] name[7,8] )[8,9] [[10,11] name[11,12] ][12,13] `[14,15] template[15,16] `[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: TaggedTemplateExpression[4,17]
        tag: MemberExpression[4,13] computed
          object: CallExpression[4,9]
            callee: Identifier[4,5] name="a"
            arguments: Identifier[7,8] name="b"
          property: Identifier[11,12] name="c"
        quasi: TemplateLiteral[14,17]
          quasis: TemplateElement[15,16] value={"raw":"d","cooked":"d"} tail
```

## prints {"mode":"beautify"}: code

```
x = a(b)[c]`d`;
```

## prints {"mode":"minify"}: code

```
x=a(b)[c]`d`;
```

## prints {"mode":"copy"}: code

```
x = a
(b)
[c]
`d`
```
