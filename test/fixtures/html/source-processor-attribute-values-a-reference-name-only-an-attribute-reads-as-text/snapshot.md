## tokenizes: tokens

```
attr[5,6|8,20|7,8|20,21]" attr[22,23|25,36|24,25|36,37]" attr[38,39|41,52|40,41|52,53]" attr[54,55|57,66|56,57|66,67]" attr[68,69|71,81|70,71|81,82]" attr[83,84|86,99|85,86|99,100]" attr[101,102|104,115|103,104|115,116]" warning[121,126]:control-character-reference attr[117,118|120,127|119,120|127,128]" attr[129,130|132,141|131,132|141,142]" open[0,143|1,4] close[143,149|145,148] text[149,150] end=150
```

## parses: tree

```
Document[0,150]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,149] name="div" name[1,4] content[143,143] startTag[0,143] endTag[143,149]
        attributes[0]: Attribute[5,21] name="a" value="ZZ&gt=YY" name[5,6] value[8,20]
        attributes[1]: Attribute[22,37] name="b" value="ZZ&gtYY" name[22,23] value[25,36]
        attributes[2]: Attribute[38,53] name="c" value="ZZ&gt;=" name[38,39] value[41,52]
        attributes[3]: Attribute[54,67] name="d" value="ZZ&gt" name[54,55] value[57,66]
        attributes[4]: Attribute[68,82] name="e" value="a&not=" name[68,69] value[71,81]
        attributes[5]: Attribute[83,100] name="f" value="a&notin;=" name[83,84] value[86,99]
        attributes[6]: Attribute[101,116] name="g" value="line\nbr" name[101,102] value[104,115]
        attributes[7]: Attribute[117,128] name="h" value="a\rb" name[117,118] value[120,127]
        attributes[8]: Attribute[129,142] name="i" value="R&D=1" name[129,130] value[132,141]
      childNodes[1]: Text[149,150] value="\n"
```

## parses: errors

```
warning[121,126]:control-character-reference warning[0,143]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div a="ZZ&amp;gt=YY" b="ZZ&amp;gtYY" c="ZZ&amp;gt;=" d="ZZ&amp;gt" e="a&amp;not=" f="a&amp;notin;=" g="line&#10;br" h="a&#13;b" i="R&amp;D=1"></div>

```

## prints {"mode":"minify"}: code

```
<div a="ZZ&gt=YY" b=ZZ&gtYY c="ZZ&amp;gt;=" d=ZZ&amp;gt e="a&not=" f="a&amp;notin;=" g="line
br" h=a&#13;b i="R&D=1"></div>

```
