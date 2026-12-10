## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] [[3,4] name[4,5] ([5,6] )[6,7] ][7,8] }[8,9] template[9,9] `[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: TemplateLiteral[0,10]
      quasis[0]: TemplateElement[1,1] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[9,9] value={"raw":"","cooked":""} tail
      expressions: ArrayExpression[3,8]
        elements: CallExpression[4,7]
          callee: Identifier[4,5] name="f"
```

## prints {"mode":"beautify"}: code

```
`${[ f() ]}`;
```

## prints {"mode":"minify"}: code

```
`${[f()]}`;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
`${[f()]}`;
```
