## tokenizes: tokens

```
open[0,5|1,4] open[5,13|6,12] text[13,23] close[23,32|25,31] attr[37,42|44,45|43,44|45,46]" open[32,47|33,36] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,13] name="svg" svg name[1,4] content[5,13] startTag[0,5]
        childNodes: Element[5,13] name="script" svg name[6,12] content[13,13] startTag[5,13]
      childNodes[1]: Element[13,47] name="p" name[14,15] content[16,47] startTag[13,16]
        childNodes: Element[16,47] name="style" name[17,22] content[23,47] startTag[16,23]
          childNodes: Text[23,47] value="</script><div class=\"x\">"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[13,16]:unexpected-html-element-in-foreign-content warning[47,47]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<svg><script></script></svg><p><style></script><div class="x"></style></p>
```

## prints {"mode":"minify"}: code

```
<svg><script></script></svg><p><style></script><div class="x"></style>
```

## prints {"mode":"copy"}: code

```
<svg><script><p><style></script><div class="x">
```
