## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] {[4,5] name[5,6] :[6,7] num[8,9] }[9,10] }[11,12] template[12,12] `[12,13] /[14,15] num[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: BinaryExpression[0,17] operator="/"
      left: TemplateLiteral[0,13]
        quasis[0]: TemplateElement[1,1] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[12,12] value={"raw":"","cooked":""} tail
        expressions: ObjectExpression[4,10]
          properties: Property[5,9] kind="init"
            key: Identifier[5,6] name="a"
            value: Literal[8,9] value=1 raw="1"
      right: Literal[16,17] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
`${{ a: 1 }}` / 2;
```

## prints {"mode":"minify"}: code

```
`${{a:1}}`/2;
```

## prints {"mode":"copy"}: code

```
`${ {a: 1} }` / 2
```
