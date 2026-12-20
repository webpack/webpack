## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] open[8,11|9,10] text[11,12] close[12,16|14,15] close[16,20|18,19] close[20,26|22,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,8] name="svg" svg name[1,4] content[5,8] startTag[0,5]
        childNodes: Element[5,8] name="g" svg name[6,7] content[8,8] startTag[5,8]
      childNodes[1]: Element[8,16] name="p" name[9,10] content[11,12] startTag[8,11] endTag[12,16]
        childNodes: Text[11,12] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[8,11]:unexpected-html-element-in-foreign-content warning[16,20]:unexpected-end-tag warning[20,26]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<svg><g></g></svg><p>b</p>
```

## prints {"mode":"minify"}: code

```
<svg><g></g></svg><p>b
```

## prints {"mode":"copy"}: code

```
<svg><g><p>b</p></g></svg>
```
