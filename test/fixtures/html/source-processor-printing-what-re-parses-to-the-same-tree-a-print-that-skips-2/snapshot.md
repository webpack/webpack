## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] text[8,9] close[9,13|11,12] open[13,23|14,22] open[23,26|24,25] text[26,27] close[27,31|29,30] close[31,42|33,41] close[42,48|44,47] open[48,51|49,50] text[51,52] end=52
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,48] name="div" name[1,4] content[5,42] startTag[0,5] endTag[42,48]
        childNodes[0]: Element[5,13] name="b" name[6,7] content[8,9] startTag[5,8] endTag[9,13]
          childNodes: Text[8,9] value="x"
        childNodes[1]: Element[13,42] name="template" name[14,22] content[23,31] startTag[13,23] endTag[31,42]
          content: DocumentFragment[0,0]
            childNodes: Element[23,31] name="i" name[24,25] content[26,27] startTag[23,26] endTag[27,31]
              childNodes: Text[26,27] value="t"
      childNodes[1]: Element[48,52] name="p" name[49,50] content[51,52] startTag[48,51]
        childNodes: Text[51,52] value="y"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><b>x</b><template><i>t</i></template></div><p>y
```

## prints {"visit":{"types":["Document","Element"],"fields":["name"],"at":[{"type":"Element","name":"div","do":"skipChildren"}]},"mode":"minify"}: code

```
<div><b>x</b><template><i>t</i></template></div><p>y
```

## prints {"visit":{"types":["Document","Element"],"fields":["name"],"at":[{"type":"Element","name":"div","do":"skipChildren"}]},"mode":"minify"}: visits

```
Document[0,0] name=""
Element[0,0] name="html"
Element[0,0] name="head"
/Element
Element[0,0] name="body"
Element[0,48] name="div" !skipChildren
/Element
Element[48,52] name="p"
/Element
/Element
/Element
/Document
```

## prints {"visit":{"types":["Document","Element"],"fields":["name"],"at":[{"type":"Element","name":"div","do":"skipChildren"}]},"mode":"beautify"}: code

```
<div><b>x</b><template><i>t</i></template></div><p>y</p>
```

## prints {"visit":{"types":["Document","Element"],"fields":["name"],"at":[{"type":"Element","name":"div","do":"skipChildren"}]},"mode":"beautify"}: visits

```
Document[0,0] name=""
Element[0,0] name="html"
Element[0,0] name="head"
/Element
Element[0,0] name="body"
Element[0,48] name="div" !skipChildren
/Element
Element[48,52] name="p"
/Element
/Element
/Element
/Document
```
