## tokenizes: tokens

```
name[0,1] </>/<=/>=[1,2] name[2,3] </>/<=/>=[3,4] `[4,5] template[5,5] `[5,6] ;[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,6] operator=">"
      left: BinaryExpression[0,3] operator="<"
        left: Identifier[0,1] name="f"
        right: Identifier[2,3] name="T"
      right: TemplateLiteral[4,6]
        quasis: TemplateElement[5,5] value={"raw":"","cooked":""} tail
```

## prints {"mode":"beautify"}: code

```
f < T > ``;
```

## prints {"mode":"minify"}: code

```
f<T>``;
```

## prints {"mode":"copy"}: code

```
f<T>``;

```
