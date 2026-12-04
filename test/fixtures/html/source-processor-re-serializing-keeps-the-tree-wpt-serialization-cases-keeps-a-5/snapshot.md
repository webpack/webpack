## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] attr[22,26|27,28] open[16,29|17,21] close[29,40|31,39] end=40
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,40] name="head" name[1,5] content[6,40] startTag[0,6]
      childNodes: Element[6,29] name="noscript" name[7,15] content[16,29] startTag[6,16]
        childNodes: Element[16,29] name="link" selfClosing name[17,21] content[29,29] startTag[16,29]
          attributes: Attribute[22,28] name="href" value="x" name[22,26] value[27,28]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<head><noscript><link href=x></noscript></head>
```

## prints {"mode":"beautify"}: code

```
<head><noscript><link href=x></noscript></head>
```
