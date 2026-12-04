## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] `[14,15] template[15,15] ${[15,17] name[17,21] }[21,22] invalidTemplate[22,25] `[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,27]
    expression: TemplateLiteral[14,26]
      quasis[0]: TemplateElement[15,15] value={"raw":"","cooked":""}
      quasis[1]: TemplateElement[22,25] value={"raw":"\\02","cooked":null} tail
      expressions: Identifier[17,21] name="test"
```

## parses: errors

```
warning[22,25]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:22)
```
