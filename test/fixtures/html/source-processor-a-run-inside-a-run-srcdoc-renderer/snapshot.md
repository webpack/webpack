## tokenizes: tokens

```
open[0,3|1,2] text[3,8] close[8,12|10,11] attr[20,26|28,40|27,28|40,41]" open[12,42|13,19] close[42,51|44,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,12] name="p" name[1,2] content[3,8] startTag[0,3] endTag[8,12]
        childNodes: Text[3,8] value="  x  "
      childNodes[1]: Element[12,51] name="iframe" name[13,19] content[42,42] startTag[12,42] endTag[42,51]
        attributes: Attribute[20,41] name="srcdoc" value="<p>  y  </p>" name[20,26] value[28,40]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>  x  </p><iframe srcdoc="<p>  y  </p>"></iframe>
```
