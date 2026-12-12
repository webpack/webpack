## tokenizes: tokens

```
`[0,1] template[1,2] ${[2,4] name[4,5] }[5,6] template[6,6] ${[6,8] +/-[8,9] name[9,10] }[10,11] template[11,11] `[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: TemplateLiteral[0,12]
      quasis[0]: TemplateElement[1,2] value={"raw":"4","cooked":"4"}
      quasis[1]: TemplateElement[6,6] value={"raw":"","cooked":""}
      quasis[2]: TemplateElement[11,11] value={"raw":"","cooked":""} tail
      expressions[0]: Identifier[4,5] name="c"
      expressions[1]: UnaryExpression[8,10] prefix operator="+"
        argument: Identifier[9,10] name="a"
```

## prints {"mode":"beautify"}: code

```
`4${c}${+a}`;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
`${c}`,+a;
```

## prints {"mode":"copy"}: code

```
`4${c}${+a}`
```
