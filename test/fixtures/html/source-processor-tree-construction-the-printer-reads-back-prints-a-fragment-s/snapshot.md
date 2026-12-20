## tokenizes: tokens

```
open[0,7|1,6] text[7,19] close[19,27|21,26] open[27,34|28,33] text[34,46] close[46,54|48,53] attr[61,65|66,74] open[54,75|55,60] text[75,87] close[87,95|89,94] attr[102,110|111,119] open[95,120|96,101] attr[127,131|132,136] open[120,137|121,126] end=137
```

## parses: tree

```
Document[0,137]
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
      childNodes[0]: Element[95,120] name="input" selfClosing name[96,101] content[120,120] startTag[95,120]
        attributes: Attribute[102,119] name="disabled" value="disabled" name[102,110] value[111,119]
      childNodes[1]: Element[120,137] name="input" selfClosing name[121,126] content[137,137] startTag[120,137]
        attributes: Attribute[127,136] name="type" value="text" name[127,131] value[132,136]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<style>a{color:red}</style><style>b{color:red}</style><style type="text/css"
  >c{color:red}</style
><input disabled="disabled" /><input type="text" />
```

## prints {"mode":"minify"}: code

```
<style>a{color:red}</style><style>b{color:red}</style><style type=text/css>c{color:red}</style><input disabled><input type=text>
```

## prints {"mode":"minify","fragmentContext":"div","mergeStyles":true,"removeRedundantAttributes":"all","renderEmbeddedSource":"builtin"}: code

```
<style>a,b,c{color:red}</style><input disabled><input>
```

## parses {"options":{"fragmentContext":"div","scripting":true}}: tree

```
Document[0,137]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,27] name="style" name[1,6] content[7,19] startTag[0,7] endTag[19,27]
      childNodes: Text[7,19] value="a{color:red}"
    childNodes[1]: Element[27,54] name="style" name[28,33] content[34,46] startTag[27,34] endTag[46,54]
      childNodes: Text[34,46] value="b{color:red}"
    childNodes[2]: Element[54,95] name="style" name[55,60] content[75,87] startTag[54,75] endTag[87,95]
      attributes: Attribute[61,74] name="type" value="text/css" name[61,65] value[66,74]
      childNodes: Text[75,87] value="c{color:red}"
    childNodes[3]: Element[95,120] name="input" selfClosing name[96,101] content[120,120] startTag[95,120]
      attributes: Attribute[102,119] name="disabled" value="disabled" name[102,110] value[111,119]
    childNodes[4]: Element[120,137] name="input" selfClosing name[121,126] content[137,137] startTag[120,137]
      attributes: Attribute[127,136] name="type" value="text" name[127,131] value[132,136]
```

## prints {"mode":"copy"}: code

```
<style>a{color:red}</style><style>b{color:red}</style><style type=text/css>c{color:red}</style><input disabled=disabled><input type=text>
```
