## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] warning[17,18]:invalid-first-character-of-tag-name text[16,19] close[19,30|21,29] close[30,37|32,36] end=37
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="span" name[1,5] content[6,30] startTag[0,6] endTag[30,37]
        childNodes: Element[6,30] name="noscript" name[7,15] content[16,19] startTag[6,16] endTag[19,30]
          childNodes: Text[16,19] value="<&>"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[17,18]:invalid-first-character-of-tag-name
```

## prints {"mode":"minify"}: code

```
<span><noscript><&></noscript></span>
```

## prints {"mode":"beautify"}: code

```
<span><noscript><&></noscript></span>
```
