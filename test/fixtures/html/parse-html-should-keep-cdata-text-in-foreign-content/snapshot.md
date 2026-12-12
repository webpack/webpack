## tokenizes: tokens

```
open[0,5|1,4] warning[5,14]:cdata-in-html-content comment[5,20|7,19|5,7]<! close[20,26|22,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="svg" svg name[1,4] content[5,20] startTag[0,5] endTag[20,26]
        childNodes: Text[5,20] value="foo"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg>foo</svg>
```

## prints {"mode":"copy"}: code

```
<svg><![CDATA[foo]]></svg>
```
