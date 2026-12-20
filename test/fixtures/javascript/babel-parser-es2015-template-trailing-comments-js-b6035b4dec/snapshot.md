## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] name[3,4] }[4,5] template[5,5] `[5,6] comment[7,17|9,17|7,9]// end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: TemplateLiteral[0,6]
      quasis[0]: TemplateElement[1,1] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[5,5] value={"raw":"","cooked":""} tail
      expressions: Identifier[3,4] name="a"
```

## prints {"mode":"beautify"}: code

```
`${a}`;
```

## prints {"mode":"copy"}: code

```
`${a}` // comment

```
