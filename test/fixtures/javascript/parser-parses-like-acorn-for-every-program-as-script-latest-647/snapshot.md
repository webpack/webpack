## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,5] ${[5,7] regexp[7,10|8,9]=/a/ }[10,11] template[11,11] `[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,12]
        quasis[0]: TemplateElement[5,5] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[11,11] value={"raw":"","cooked":""} tail
        expressions: Literal[7,10] raw="/a/"
```

## prints {"mode":"beautify"}: code

```
x = `${/a/}`;
```

## prints {"mode":"minify"}: code

```
x=`${/a/}`;
```
