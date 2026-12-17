## tokenizes: tokens

```
attr[8,14|16,24|15,16|24,25]" open[0,26|1,7] close[26,35|28,34] open[35,42|36,41] text[42,48] close[48,56|50,55] warning[66,67]:unexpected-null-character warning[74,75]:unexpected-null-character attr[59,64|66,75|65,66|75,76]" open[56,77|57,58] text[77,78] close[78,82|80,81] end=82
```

## parses: tree

```
Document[0,82]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,35] name="iframe" name[1,7] content[26,26] startTag[0,26] endTag[26,35]
        attributes: Attribute[8,25] name="srcdoc" value="<b>q</b>" name[8,14] value[16,24]
      childNodes[1]: Element[35,56] name="style" name[36,41] content[42,48] startTag[35,42] endTag[48,56]
        childNodes: Text[42,48] value="a{b:c}"
      childNodes[2]: Element[56,82] name="p" name[57,58] content[77,78] startTag[56,77] endTag[78,82]
        attributes: Attribute[59,76] name="title" value="\u00000:0\u0000" name[59,64] value[66,75]
        childNodes: Text[77,78] value="t"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag warning[66,67]:unexpected-null-character warning[74,75]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
<iframe
  srcdoc="<b>q</b>"
></iframe><style>a{b:c}</style><p title="\u0000&#48;:0\u0000">t</p>
```

## prints {"mode":"minify"}: code

```
<iframe srcdoc="<b>q</b>"></iframe><style>a{b:c}</style><p title=\u00000:0\u0000>t
```

## prints {"mode":"copy"}: code

```
<iframe srcdoc="<b>q</b>"></iframe><style>a{b:c}</style><p title="\u0000&#48;:0\u0000">t</p>
```
