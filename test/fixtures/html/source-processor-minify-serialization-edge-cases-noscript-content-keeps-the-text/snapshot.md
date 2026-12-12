## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] text[16,29] close[29,40|31,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,40] name="body" name[1,5] content[6,40] startTag[0,6]
      childNodes: Element[6,40] name="noscript" name[7,15] content[16,29] startTag[6,16] endTag[29,40]
        childNodes: Text[16,29] value="a <b> c"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<body><noscript>a &lt;b&gt; c</noscript></body>
```

## prints {"mode":"copy"}: code

```
<body><noscript>a &lt;b&gt; c</noscript>
```
