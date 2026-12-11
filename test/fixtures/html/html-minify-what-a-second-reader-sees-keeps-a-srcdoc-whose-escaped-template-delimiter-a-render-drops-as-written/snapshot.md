## tokenizes: tokens

```
attr[8,14|16,59|15,16|59,60]" open[0,61|1,7] close[61,70|63,69] text[70,71] end=71
```

## parses: tree

```
Document[0,71]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,70] name="iframe" name[1,7] content[61,61] startTag[0,61] endTag[61,70]
        attributes: Attribute[8,60] name="srcdoc" value="<!--{{old}}-->{{value}}" name[8,14] value[16,59]
      childNodes[1]: Text[70,71] value="\n"
```

## parses: errors

```
warning[0,61]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<iframe srcdoc="<!--&#123;&#123;old&#125;&#125;-->{{value}}"></iframe>

```
