## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] error[60,60]:eof-in-comment comment[16,60|20,60|16,20]<!-- end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,60] name="body" name[1,5] content[6,60] startTag[0,6]
      childNodes: Element[6,60] name="noscript" name[7,15] content[16,60] startTag[6,16]
        childNodes: Comment[16,60] value="</noscript><img alt=\"--&gt;<b title=x>\">"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag error[60,60]:eof-in-comment warning[60,60]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<body><noscript><!--</noscript><img alt="--&gt;<b title=x>" />
```

## prints {"mode":"minify"}: code

```
<body><noscript><!--</noscript><img alt="--&gt;<b title=x>">
```

## prints {"mode":"copy"}: code

```
<body><noscript><!--</noscript><img alt="--&gt;<b title=x>">
```
