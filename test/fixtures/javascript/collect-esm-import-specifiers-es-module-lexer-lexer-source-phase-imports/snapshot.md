## tokenizes: tokens

```
import[7,13] name[14,20] name[29,35] name[36,40] string[41,52|42,51]="specifier" import[66,72] name[73,79] name[80,84] name[85,89] string[90,98|91,97]="./x.js" with[99,103] {[104,105] name[106,110] :[110,111] string[112,117|113,116]="css" }[118,119] import[127,133] name[134,140] name[141,145] string[146,149|147,148]="x" import[157,163] .[163,164] name[164,170] ([170,171] string[171,177|172,176]="blah" )[177,178] ;[178,179] end=189
```

## parses: tree

```
Program[0,189] sourceType="module"
  body[0]: ImportDeclaration[7,52] phase="source"
    specifiers: ImportDefaultSpecifier[29,35]
      local: Identifier[29,35] name="source"
    source: Literal[41,52] value="specifier" raw="'specifier'"
  body[1]: ImportDeclaration[66,119] phase="source"
    specifiers: ImportDefaultSpecifier[80,84]
      local: Identifier[80,84] name="blah"
    source: Literal[90,98] value="./x.js" raw="'./x.js'"
    attributes: ImportAttribute[106,117]
      key: Identifier[106,110] name="type"
      value: Literal[112,117] value="css" raw="'css'"
  body[2]: ImportDeclaration[127,149]
    specifiers: ImportDefaultSpecifier[134,140]
      local: Identifier[134,140] name="source"
    source: Literal[146,149] value="x" raw="'x'"
  body[3]: ExpressionStatement[157,179]
    expression: ImportExpression[157,178] phase="source"
      source: Literal[171,177] value="blah" raw="'blah'"
```

## parses: errors

```
warning[134,140]:var-redeclaration
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'source' has already been declared (7:13)
```
