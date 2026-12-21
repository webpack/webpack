## tokenizes: tokens

```
open[0,10|1,9] warning[13,14]:invalid-first-character-of-tag-name text[10,16] comment[16,41|20,38|16,20]<!-- close[41,49|43,48] attr[52,56|58,59|57,58|59,60]" open[49,61|50,51] text[61,62] close[62,66|64,65] open[66,76|67,75] comment[76,109|80,106|76,80]<!-- text[109,111] attr[114,116|118,119|117,118|119,120]" open[111,121|112,113] text[121,122] close[122,126|124,125] end=126
```

## parses: tree

```
Document[0,126]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,10] name="noscript" name[1,9] content[10,10] startTag[0,10]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[10,16] value="a < b "
      childNodes[1]: Comment[16,41] value="</noscript><style>"
      childNodes[2]: Element[49,66] name="a" name[50,51] content[61,62] startTag[49,61] endTag[62,66]
        attributes: Attribute[52,60] name="href" value="x" name[52,56] value[58,59]
        childNodes: Text[61,62] value="y"
      childNodes[3]: Element[66,126] name="noscript" name[67,75] content[76,126] startTag[66,76]
        childNodes[0]: Comment[76,109] value="</noscript><p>x</p title=\""
        childNodes[1]: Text[109,111] value="\">"
        childNodes[2]: Element[111,126] name="b" name[112,113] content[121,122] startTag[111,121] endTag[122,126]
          attributes: Attribute[114,120] name="id" value="y" name[114,116] value[118,119]
          childNodes: Text[121,122] value="z"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[13,14]:invalid-first-character-of-tag-name warning[10,16]:char-in-head-noscript warning[41,49]:unexpected-end-tag warning[126,126]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<noscript>a < b <!--</noscript><style>--></style><a href="x">y</a><noscript><!--</noscript><p>x</p title="-->"><b id="y">z</b>
```

## prints {"mode":"minify"}: code

```
<noscript>a < b <!--</noscript><style>--></style><a href=x>y</a><noscript><!--</noscript><p>x</p title="-->"><b id=y>z</b>
```
