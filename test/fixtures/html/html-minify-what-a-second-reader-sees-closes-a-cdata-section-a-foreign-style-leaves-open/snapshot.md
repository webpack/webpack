## tokenizes: tokens

```
open[0,5|1,4] open[5,12|6,11] text[12,60] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,60] name="svg" svg name[1,4] content[5,60] startTag[0,5]
        childNodes: Element[5,60] name="style" svg name[6,11] content[12,60] startTag[5,12]
          childNodes: Text[12,60] value="{{live{{literal rect{}"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag error[60,60]:eof-in-cdata warning[60,60]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<svg><style><![CDATA[{{live]]>&#123;{literal<![CDATA[ rect{}]]></style></svg>
```

## prints {"mode":"copy"}: code

```
<svg><style><![CDATA[{{live]]>&#123;{literal<![CDATA[ rect{}
```
