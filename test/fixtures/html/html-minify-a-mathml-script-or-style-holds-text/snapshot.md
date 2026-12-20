## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] open[22,30|23,29] text[30,47] close[47,56|49,55] open[56,63|57,62] text[63,79] close[79,87|81,86] close[87,94|89,93] text[94,95] open[95,100|96,99] open[100,108|101,107] text[108,118] close[118,127|120,126] open[127,134|128,133] text[134,150] close[150,158|152,157] close[158,164|160,163] text[164,165] end=165
```

## parses: tree

```
Document[0,165]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[16,94] name="math" mathml name[17,21] content[22,87] startTag[16,22] endTag[87,94]
        childNodes[0]: Element[22,56] name="script" mathml name[23,29] content[30,47] startTag[22,30] endTag[47,56]
          childNodes: Text[30,47] value="More MathML text."
        childNodes[1]: Element[56,87] name="style" mathml name[57,62] content[63,79] startTag[56,63] endTag[79,87]
          childNodes: Text[63,79] value="a { color: red }"
      childNodes[1]: Text[94,95] value="\n"
      childNodes[2]: Element[95,164] name="svg" svg name[96,99] content[100,158] startTag[95,100] endTag[158,164]
        childNodes[0]: Element[100,127] name="script" svg name[101,107] content[108,118] startTag[100,108] endTag[118,127]
          childNodes: Text[108,118] value="let a = 1;"
        childNodes[1]: Element[127,158] name="style" svg name[128,133] content[134,150] startTag[127,134] endTag[150,158]
          childNodes: Text[134,150] value="a { color: red }"
      childNodes[3]: Text[164,165] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<math><script>More MathML text.</script><style>a { color: red }</style></math>
<svg><script>let a = 1;</script><style>a { color: red }</style></svg>

```

## prints {"mode":"minify"}: code

```
<!doctype html><math><script>More MathML text.</script><style>a { color: red }</style></math>
<svg><script>let a = 1;</script><style>a { color: red }</style></svg>

```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<!doctype html><math><script>More MathML text.</script><style>a { color: red }</style></math>
<svg><script>let a = 1;</script><style>a { color: red }</style></svg>

```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/script:"let a = 1;" css/embedded-stylesheet:"a { color: red }" svg/foreign-element:"<svg><script>let a = 1;</script><style>a { color: red }</style></svg>"
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<!doctype html><math><script>More MathML text.</script><style>a { color: red }</style></math>
<svg><script>let a = 1;</script><style>a{color:red}</style></svg>

```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<math><script>More MathML text.</script><style>a { color: red }</style></math>
<svg><script>let a = 1;</script><style>a { color: red }</style></svg>

```
