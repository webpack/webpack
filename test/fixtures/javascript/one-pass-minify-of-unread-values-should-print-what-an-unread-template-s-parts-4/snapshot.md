## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] {[3,4] name[4,5] :[5,6] name[6,7] ([7,8] )[8,9] }[9,10] }[10,11] template[11,11] `[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: TemplateLiteral[0,12]
      quasis[0]: TemplateElement[1,1] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[11,11] value={"raw":"","cooked":""} tail
      expressions: ObjectExpression[3,10]
        properties: Property[4,9] kind="init"
          key: Identifier[4,5] name="a"
          value: CallExpression[6,9]
            callee: Identifier[6,7] name="f"
```

## prints {"mode":"beautify"}: code

```
`${{ a: f() }}`;
```

## prints {"mode":"minify"}: code

```
`${{a:f()}}`;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f();
```

## prints {"mode":"copy"}: code

```
`${{a:f()}}`
```
