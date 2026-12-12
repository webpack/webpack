## tokenizes: tokens

```
open[0,3|1,2] open[3,8|4,7] attr[16,22|24,40|23,24|40,41]" open[8,42|9,15] close[42,51|44,50] close[51,57|53,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,57] name="p" name[1,2] content[3,57] startTag[0,3]
        childNodes: Element[3,57] name="svg" svg name[4,7] content[8,51] startTag[3,8] endTag[51,57]
          childNodes: Element[8,51] name="iframe" svg name[9,15] content[42,42] startTag[8,42] endTag[42,51]
            attributes: Attribute[16,41] name="srcdoc" value="<!-- k -->" name[16,22] value[24,40]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p><svg><iframe srcdoc="&lt;!-- k --&gt;"></iframe></svg></p>
```

## prints {"mode":"minify"}: code

```
<p><svg><iframe srcdoc="<!-- k -->"></iframe></svg>
```

## prints {"mode":"copy"}: code

```
<p><svg><iframe srcdoc="&lt;!-- k --&gt;"></iframe></svg>
```
