## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] text[17,40] close[40,48|42,47] attr[51,53|55,56|54,55|56,57]" open[48,58|49,50] text[58,59] close[59,63|61,62] open[63,73|64,72] warning[73,75]:incorrectly-opened-comment comment[73,88|75,87|73,75]<! attr[91,93|95,96|94,95|96,97]" open[88,98|89,90] text[98,99] attr[102,104|106,107|105,106|107,108]" open[99,109|100,101] text[109,110] close[110,114|112,113] end=114
```

## parses: tree

```
Document[0,114]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,48] name="noscript" name[1,9] content[10,48] startTag[0,10]
        childNodes: Element[10,48] name="style" name[11,16] content[17,40] startTag[10,17] endTag[40,48]
          childNodes: Text[17,40] value="</noscript><a href=\"x\">"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[48,63] name="b" name[49,50] content[58,59] startTag[48,58] endTag[59,63]
        attributes: Attribute[51,57] name="id" value="y" name[51,53] value[55,56]
        childNodes: Text[58,59] value="z"
      childNodes[1]: Element[63,114] name="noscript" name[64,72] content[73,114] startTag[63,73]
        childNodes[0]: Comment[73,88] value="x </noscript"
        childNodes[1]: Element[88,114] name="i" name[89,90] content[98,114] startTag[88,98]
          attributes: Attribute[91,97] name="id" value="q" name[91,93] value[95,96]
          childNodes[0]: Text[98,99] value=">"
          childNodes[1]: Element[99,114] name="u" name[100,101] content[109,110] startTag[99,109] endTag[110,114]
            attributes: Attribute[102,108] name="id" value="r" name[102,104] value[106,107]
            childNodes: Text[109,110] value="s"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[48,58]:unexpected-inhead-noscript-tag warning[73,75]:incorrectly-opened-comment warning[114,114]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<noscript><style></noscript><a href="x"></style><b id="y">z</b><noscript><!x </noscript><i id="q">><u id="r">s</u>
```

## prints {"mode":"minify"}: code

```
<noscript><style></noscript><a href="x"></style><b id=y>z</b><noscript><!x </noscript><i id=q>><u id=r>s</u>
```
