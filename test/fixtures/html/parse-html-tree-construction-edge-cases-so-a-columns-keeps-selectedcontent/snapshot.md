## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] text[33,34] close[34,52|36,51] close[52,61|54,60] close[61,70|63,69] end=70
```

## parses: tree

```
Document[0,70]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,70] name="select" name[1,7] content[8,61] startTag[0,8] endTag[61,70]
        childNodes: Element[8,61] name="button" name[9,15] content[16,52] startTag[8,16] endTag[52,61]
          childNodes: Element[16,52] name="selectedcontent" name[17,32] content[33,34] startTag[16,33] endTag[34,52]
            childNodes: Text[33,34] value="x"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<select><button><selectedcontent>x</selectedcontent></button></select>
```
