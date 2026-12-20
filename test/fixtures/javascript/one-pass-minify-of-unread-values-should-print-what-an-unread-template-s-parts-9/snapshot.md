## tokenizes: tokens

```
name[0,1] =[1,2] `[2,3] template[3,3] ${[3,5] name[5,6] ([6,7] )[7,8] }[8,9] template[9,9] `[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[2,10]
        quasis[0]: TemplateElement[3,3] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[9,9] value={"raw":"","cooked":""} tail
        expressions: CallExpression[5,8]
          callee: Identifier[5,6] name="f"
```

## prints {"mode":"beautify"}: code

```
x = `${f()}`;
```

## prints {"mode":"minify"}: code

```
x=`${f()}`;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x=`${f()}`;
```

## prints {"mode":"copy"}: code

```
x=`${f()}`
```
