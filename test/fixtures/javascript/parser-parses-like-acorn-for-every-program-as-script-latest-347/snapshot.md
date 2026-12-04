## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] invalidTemplate[5,8] `[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,9]
        quasis: TemplateElement[5,8] value={"raw":"\\08","cooked":null} tail
```

## parses: errors

```
warning[5,8]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:5)
```
