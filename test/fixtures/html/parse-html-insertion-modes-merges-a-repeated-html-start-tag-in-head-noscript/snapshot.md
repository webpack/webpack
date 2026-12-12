## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] attr[22,27|29,32|28,29|32,33]" open[16,34|17,21] comment[34,44|38,41|34,38]<!-- close[44,55|46,54] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,55] name="head" name[1,5] content[6,55] startTag[0,6]
      childNodes: Element[6,44] name="noscript" name[7,15] content[16,44] startTag[6,16]
        childNodes: Comment[34,44] value="foo"
    childNodes[1]: Element[0,0] name="body"
    attributes: Attribute[22,33] name="class" value="foo" name[22,27] value[29,32]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[16,34]:non-html-root
```

## prints {"mode":"beautify"}: code

```
<head><noscript><html class="foo"><!--foo--></noscript></head>
```

## prints {"mode":"copy"}: code

```
<head><noscript><html class="foo"><!--foo--></noscript>
```
