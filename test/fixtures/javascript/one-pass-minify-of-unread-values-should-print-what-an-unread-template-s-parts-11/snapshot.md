## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] comment[3,8|5,6|3,5]/* name[8,9] }[9,10] template[10,10] `[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: TemplateLiteral[0,11]
      quasis[0]: TemplateElement[1,1] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[10,10] value={"raw":"","cooked":""} tail
      expressions: Identifier[8,9] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
`${a}`;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
`${a}`;
```
