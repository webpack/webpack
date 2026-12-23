## tokenizes: tokens

```
comment[0,78|2,78|0,2]// `[79,80] template[80,81] ${[81,83] name[83,84] }[84,85] template[85,85] `[85,86] ??[87,89] name[90,91] ;[91,92] end=93
```

## parses: tree

```
Program[0,93] sourceType="module"
  body: ExpressionStatement[79,92]
    expression: LogicalExpression[79,91] operator="??"
      left: TemplateLiteral[79,86]
        quasis[0]: TemplateElement[80,81] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[85,85] value={"raw":"","cooked":""} tail
        expressions: Identifier[83,84] name="a"
      right: Identifier[90,91] name="a"
```

## prints {"mode":"beautify"}: code

```
`x${a}` ?? a;
```

## prints {"mode":"minify"}: code

```
`x${a}`??a;
```

## prints {"mode":"minify","compress":{}}: code

```
`${a}`;
```

## prints {"mode":"copy"}: code

```
// the left side decides, so nothing reads the template but what its parts run
`x${a}` ?? a;

```
