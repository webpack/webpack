## tokenizes: tokens

```
`[0,1] template[1,2] ${[2,4] name[4,5] }[5,6] template[6,6] `[6,7] ||[7,9] null[9,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: LogicalExpression[0,13] operator="||"
      left: TemplateLiteral[0,7]
        quasis[0]: TemplateElement[1,2] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[6,6] value={"raw":"","cooked":""} tail
        expressions: Identifier[4,5] name="a"
      right: Literal[9,13] raw="null"
```

## prints {"mode":"beautify"}: code

```
`x${a}` || null;
```

## prints {"mode":"minify"}: code

```
`x${a}`||null;
```

## prints {"mode":"minify","compress":true}: code

```
`${a}`;
```

## prints {"mode":"copy"}: code

```
`x${a}`||null
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
`${a}`;
```
