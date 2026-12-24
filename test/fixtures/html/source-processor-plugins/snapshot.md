## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] text[8,11] close[11,16|13,15] open[16,20|17,19] text[20,23] close[23,28|25,27] close[28,33|30,32] open[33,36|34,35] text[36,41] close[41,45|43,44] open[45,55|46,54] open[55,58|56,57] text[58,62] close[62,66|64,65] close[66,77|68,76] text[77,78] end=78
```

## parses: tree

```
Document[0,78]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,33] name="ul" name[1,3] content[4,28] startTag[0,4] endTag[28,33]
        childNodes[0]: Element[4,16] name="li" name[5,7] content[8,11] startTag[4,8] endTag[11,16]
          childNodes: Text[8,11] value="One"
        childNodes[1]: Element[16,28] name="li" name[17,19] content[20,23] startTag[16,20] endTag[23,28]
          childNodes: Text[20,23] value="Two"
      childNodes[1]: Element[33,45] name="p" name[34,35] content[36,41] startTag[33,36] endTag[41,45]
        childNodes: Text[36,41] value="Three"
      childNodes[2]: Element[45,77] name="template" name[46,54] content[55,66] startTag[45,55] endTag[66,77]
        content: DocumentFragment[0,0]
          childNodes: Element[55,66] name="i" name[56,57] content[58,62] startTag[55,58] endTag[62,66]
            childNodes: Text[58,62] value="Four"
      childNodes[3]: Text[77,78] value="\n"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<ul><li>One</li><li>Two</li></ul><p>Three</p><template><i>Four</i></template>

```

## prints {"mode":"minify"}: code

```
<ul><li>One<li>Two</ul><p>Three</p><template><i>Four</i></template>

```
