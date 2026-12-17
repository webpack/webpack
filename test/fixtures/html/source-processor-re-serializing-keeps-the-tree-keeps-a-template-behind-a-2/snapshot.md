## tokenizes: tokens

```
open[0,4|1,3] open[4,11|5,10] open[11,16|12,15] close[16,27|18,26] open[27,37|28,36] close[37,48|39,47] close[48,56|50,55] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,4] name="br" selfClosing name[1,3] content[4,4] startTag[0,4]
      childNodes[1]: Element[4,56] name="table" name[5,10] content[11,48] startTag[4,11] endTag[48,56]
        childNodes[0]: Element[11,16] name="colgroup" name[12,15] content[16,16]
          childNodes: Element[11,16] name="col" selfClosing name[12,15] content[16,16] startTag[11,16]
        childNodes[1]: Element[27,48] name="template" name[28,36] content[37,37] startTag[27,37] endTag[37,48]
          content: DocumentFragment[0,0]
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<br /><table><col /></colgroup><template></template></table>
```

## prints {"mode":"minify"}: code

```
<br><table><col></colgroup><template></template></table>
```

## prints {"mode":"copy"}: code

```
<br><table><col></colgroup><template></template></table>
```
