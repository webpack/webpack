## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] name[3,4] ([4,5] )[5,6] ==/!=/===/!==[6,9] name[9,10] }[10,11] template[11,11] `[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: TemplateLiteral[0,12]
      quasis[0]: TemplateElement[1,1] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[11,11] value={"raw":"","cooked":""} tail
      expressions: BinaryExpression[3,10] operator="==="
        left: CallExpression[3,6]
          callee: Identifier[3,4] name="a"
        right: Identifier[9,10] name="b"
```

## prints {"mode":"beautify"}: code

```
`${a() === b}`;
```

## prints {"mode":"minify"}: code

```
`${a()===b}`;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a(),b;
```

## prints {"mode":"copy"}: code

```
`${a()===b}`
```
