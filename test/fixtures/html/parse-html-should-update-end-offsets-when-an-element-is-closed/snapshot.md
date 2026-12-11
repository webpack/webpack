## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] text[11,15] close[15,21|17,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="div" name[1,4] content[5,15] startTag[0,5] endTag[15,21]
        childNodes: Element[5,15] name="span" name[6,10] content[11,15] startTag[5,11]
          childNodes: Text[11,15] value="text"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[15,21]:end-tag-too-early
```

## prints {"mode":"beautify"}: code

```
<div><span>text</span></div>
```

## prints {"mode":"copy"}: code

```
<div><span>text</div>
```
