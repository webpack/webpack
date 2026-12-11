## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,8] `[8,9] ;[9,10] name[11,12] =[13,14] `[15,16] template[16,17] `[17,18] ;[18,19] name[20,21] =[22,23] `[24,25] template[25,27] `[27,28] ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,9]
        quasis: TemplateElement[5,8] value={"raw":"a$b","cooked":"a$b"} tail
  body[1]: ExpressionStatement[11,19]
    expression: AssignmentExpression[11,18] operator="="
      left: Identifier[11,12] name="x"
      right: TemplateLiteral[15,18]
        quasis: TemplateElement[16,17] value={"raw":"$","cooked":"$"} tail
  body[2]: ExpressionStatement[20,29]
    expression: AssignmentExpression[20,28] operator="="
      left: Identifier[20,21] name="x"
      right: TemplateLiteral[24,28]
        quasis: TemplateElement[25,27] value={"raw":"a$","cooked":"a$"} tail
```

## prints {"mode":"beautify"}: code

```
x = `a$b`;
x = `$`;
x = `a$`;
```

## prints {"mode":"minify"}: code

```
x=`a$b`;x=`$`;x=`a$`;
```

## prints {"mode":"copy"}: code

```
x = `a$b`; x = `$`; x = `a$`;
```
