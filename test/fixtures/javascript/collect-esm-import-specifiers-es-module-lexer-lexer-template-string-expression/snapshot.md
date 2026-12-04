## tokenizes: tokens

```
`[7,8] template[8,9] `[9,10] import[17,23] string[24,27|25,26]="a" ;[27,28] `[35,36] template[36,36] `[36,37] export[44,50] {[51,52] name[53,54] }[55,56] ;[56,57] `[64,65] template[65,68] `[68,69] import[76,82] ([82,83] `[83,84] template[84,85] `[85,86] )[86,87] ;[87,88] `[95,96] template[96,99] `[99,100] end=105
```

## parses: tree

```
Program[0,105] sourceType="module"
  body[0]: ExpressionStatement[7,10]
    expression: TemplateLiteral[7,10]
      quasis: TemplateElement[8,9] value={"raw":"$","cooked":"$"} tail
  body[1]: ImportDeclaration[17,28]
    source: Literal[24,27] value="a" raw="'a'"
  body[2]: ExpressionStatement[35,37]
    expression: TemplateLiteral[35,37]
      quasis: TemplateElement[36,36] value={"raw":"","cooked":""} tail
  body[3]: ExportNamedDeclaration[44,57]
    specifiers: ExportSpecifier[53,54]
      local: Identifier[53,54] name="b"
      exported: Identifier[53,54] name="b"
  body[4]: ExpressionStatement[64,69]
    expression: TemplateLiteral[64,69]
      quasis: TemplateElement[65,68] value={"raw":"a$b","cooked":"a$b"} tail
  body[5]: ExpressionStatement[76,88]
    expression: ImportExpression[76,87]
      source: TemplateLiteral[83,86]
        quasis: TemplateElement[84,85] value={"raw":"$","cooked":"$"} tail
  body[6]: ExpressionStatement[95,100]
    expression: TemplateLiteral[95,100]
      quasis: TemplateElement[96,99] value={"raw":"{$}","cooked":"{$}"} tail
```

## parses: errors

```
warning[53,54]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Export 'b' is not defined (5:15)
```
