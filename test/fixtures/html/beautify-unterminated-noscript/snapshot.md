## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] text[13,29] error[32,32]:eof-in-tag close[29,32|31,32] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,10] name="noscript" name[1,9] content[10,10] startTag[0,10]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[10,32] name="p" name[11,12] content[13,32] startTag[10,13]
        childNodes: Text[13,29] value="Scripts are off."
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,13]:unexpected-inhead-noscript-tag error[32,32]:eof-in-tag
```

## prints {"mode":"beautify"}: code

```
<noscript><p>Scripts are off.</p
```

## prints {"mode":"beautify","printWidth":20}: code

```
<noscript
  ><p>Scripts are off.</p
```
