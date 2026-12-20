## tokenizes: tokens

```
open[0,7|1,6] text[7,19] close[19,27|21,26] open[27,34|28,33] text[34,46] close[46,54|48,53] attr[61,65|66,74] open[54,75|55,60] text[75,87] close[87,95|89,94] attr[103,111|112,120] open[95,121|96,102] end=121
```

## parses: tree

```
Document[0,121]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,27] name="style" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
        childNodes: Text[7,19] value="a{color:red}"
      childNodes[1]: Element[27,54] name="style" name[28,33] content[34,46] startTag[27,34] endTag[46,54]
        childNodes: Text[34,46] value="b{color:red}"
      childNodes[2]: Element[54,95] name="style" name[55,60] content[75,87] startTag[54,75] endTag[87,95]
        attributes: Attribute[61,74] name="type" value="text/css" name[61,65] value[66,74]
        childNodes: Text[75,87] value="c{color:red}"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[95,121] name="option" name[96,102] content[121,121] startTag[95,121]
        attributes: Attribute[103,120] name="selected" value="selected" name[103,111] value[112,120]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{color:red}</style><style>b{color:red}</style><style type="text/css"
  >c{color:red}</style
><option selected="selected"></option>
```

## prints {"mode":"minify"}: code

```
<style>a{color:red}</style><style>b{color:red}</style><style type=text/css>c{color:red}</style><option selected>
```

## prints {"mode":"beautify","fragmentContext":"select"}: code

```
<style>a{color:red}</style><style>b{color:red}</style><style type="text/css"
  >c{color:red}</style
><option selected="selected">
```

## prints {"mode":"minify","fragmentContext":"select","mergeStyles":true,"removeRedundantAttributes":"all","renderEmbeddedSource":"builtin"}: code

```
<style>a{color:red}</style><style>b{color:red}</style><style type=text/css>c{color:red}</style><option selected=selected>
```

## prints {"mode":"copy"}: code

```
<style>a{color:red}</style><style>b{color:red}</style><style type=text/css>c{color:red}</style><option selected=selected>
```

## parses {"options":{"fragmentContext":"select","scripting":true}}: tree

```
Document[0,121]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,27] name="style" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
      childNodes: Text[7,19] value="a{color:red}"
    childNodes[1]: Element[27,54] name="style" name[28,33] content[34,46] startTag[27,34] endTag[46,54]
      childNodes: Text[34,46] value="b{color:red}"
    childNodes[2]: Element[54,95] name="style" name[55,60] content[75,87] startTag[54,75] endTag[87,95]
      attributes: Attribute[61,74] name="type" value="text/css" name[61,65] value[66,74]
      childNodes: Text[75,87] value="c{color:red}"
    childNodes[3]: Element[95,121] name="option" name[96,102] content[121,121] startTag[95,121]
      attributes: Attribute[103,120] name="selected" value="selected" name[103,111] value[112,120]
```
