## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] invalidTemplate[5,15] `[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,16]
        quasis: TemplateElement[5,15] value={"raw":"\\u{110000}","cooked":null} tail
```

## parses: errors

```
warning[5,15]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:5)
```
