## tokenizes: tokens

```
export[7,13] default[14,21] regexp[22,27|23,26]=/[`]/ export[34,40] default[41,48] num[49,50] /[50,51] num[51,52] export[59,65] default[66,73] comment[74,84|76,82|74,76]/* num[85,86] /[86,87] num[87,88] export[95,101] default[102,109] comment[110,120|112,118|110,112]/* regexp[121,128|122,127]=/regex/ export[135,141] default[142,149] comment[156,171|158,171|156,158]// regexp[178,185|179,184]=/regex/ export[192,198] default[199,206] comment[213,228|215,228|213,215]// num[235,236] /[237,238] num[239,240] end=245
```

## parses: tree

```
Program[0,245] sourceType="module"
  body[0]: ExportDefaultDeclaration[7,27]
    declaration: Literal[22,27] raw="/[`]/"
  body[1]: ExportDefaultDeclaration[34,52]
    declaration: BinaryExpression[49,52] operator="/"
      left: Literal[49,50] value=1 raw="1"
      right: Literal[51,52] value=2 raw="2"
  body[2]: ExportDefaultDeclaration[59,88]
    declaration: BinaryExpression[85,88] operator="/"
      left: Literal[85,86] value=1 raw="1"
      right: Literal[87,88] value=2 raw="2"
  body[3]: ExportDefaultDeclaration[95,128]
    declaration: Literal[121,128] raw="/regex/"
  body[4]: ExportDefaultDeclaration[135,185]
    declaration: Literal[178,185] raw="/regex/"
  body[5]: ExportDefaultDeclaration[192,240]
    declaration: BinaryExpression[235,240] operator="/"
      left: Literal[235,236] value=1 raw="1"
      right: Literal[239,240] value=2 raw="2"
```

## parses: errors

```
warning[41,48]:duplicate-default-export warning[66,73]:duplicate-default-export warning[102,109]:duplicate-default-export warning[142,149]:duplicate-default-export warning[199,206]:duplicate-default-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'default' (3:13)
```
