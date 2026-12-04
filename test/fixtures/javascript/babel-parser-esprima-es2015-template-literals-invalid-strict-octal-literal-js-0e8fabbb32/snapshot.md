## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] `[14,15] invalidTemplate[15,18] `[18,19] ;[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,20]
    expression: TemplateLiteral[14,19]
      quasis: TemplateElement[15,18] value={"raw":"\\00","cooked":null} tail
```

## parses: errors

```
warning[15,18]:invalid-escape-sequence-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad escape sequence in untagged template literal (1:15)
```
