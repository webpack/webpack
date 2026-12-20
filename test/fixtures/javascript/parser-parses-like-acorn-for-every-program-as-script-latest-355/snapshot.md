## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,5] ${[5,7] name[7,8] }[8,9] template[9,10] `[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,11]
        quasis[0]: TemplateElement[5,5] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[9,10] value={"raw":"}","cooked":"}"} tail
        expressions: Identifier[7,8] name="a"
```

## prints {"mode":"beautify"}: code

```
x = `${a}}`;
```

## prints {"mode":"minify"}: code

```
x=`${a}}`;
```

## prints {"mode":"copy"}: code

```
x = `${a}}`
```
