## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,9]="a\nb" `[9,10] ;[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,10]
        quasis: TemplateElement[5,9] value={"raw":"a\nb","cooked":"a\nb"} tail
```

## prints {"mode":"beautify"}: code

```
x = `a\nb`;
```

## prints {"mode":"minify"}: code

```
x=`a\nb`;
```

## prints {"mode":"copy"}: code

```
"x = `a\r\nb`;"
```
