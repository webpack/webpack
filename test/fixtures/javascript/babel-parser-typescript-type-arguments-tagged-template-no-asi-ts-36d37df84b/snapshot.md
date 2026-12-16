## tokenizes: tokens

```
new[0,3] name[4,5] </>/<=/>=[5,6] name[6,7] </>/<=/>=[7,8] `[9,10] template[10,10] `[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: BinaryExpression[0,11] operator=">"
      left: BinaryExpression[0,7] operator="<"
        left: NewExpression[0,5]
          callee: Identifier[4,5] name="C"
        right: Identifier[6,7] name="T"
      right: TemplateLiteral[9,11]
        quasis: TemplateElement[10,10] value={"raw":"","cooked":""} tail
```

## prints {"mode":"beautify"}: code

```
new C() < T > ``;
```

## prints {"mode":"minify"}: code

```
new C<T>``;
```

## prints {"mode":"copy"}: code

```
new C<T>
``

```
