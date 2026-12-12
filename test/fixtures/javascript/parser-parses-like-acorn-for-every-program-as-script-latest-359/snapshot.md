## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,11]="\n\n\n  " `[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,12]
        quasis: TemplateElement[5,11] value={"raw":"\n\n\n  ","cooked":"\n\n\n  "} tail
```

## prints {"mode":"beautify"}: code

```
x = `\n\n\n\u2028\u2029`;
```

## prints {"mode":"minify"}: code

```
x=`\n\n\n\u2028\u2029`;
```

## prints {"mode":"copy"}: code

```
"x = `\r\n\n\r  `"
```
