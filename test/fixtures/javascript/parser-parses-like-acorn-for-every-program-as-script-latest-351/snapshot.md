## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] invalidTemplate[5,7] `[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,8]
        quasis: TemplateElement[5,7] value={"raw":"\\1","cooked":null} tail
```

## parses: errors

```
warning[5,7]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:5)
```
