## tokenizes: tokens

```
open[0,3|1,2] close[3,7|5,6] open[7,12|8,11] open[12,18|13,17] text[18,19] close[19,26|21,25] close[26,32|28,31] open[32,38|33,37] close[38,45|40,44] text[45,46] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,7] name="p" name[1,2] content[3,3] startTag[0,3] endTag[3,7]
      childNodes[1]: Element[7,32] name="pre" name[8,11] content[12,26] startTag[7,12] endTag[26,32]
        childNodes: Element[12,26] name="code" name[13,17] content[18,19] startTag[12,18] endTag[19,26]
          childNodes: Text[18,19] value="a"
      childNodes[2]: Element[32,45] name="span" name[33,37] content[38,38] startTag[32,38] endTag[38,45]
      childNodes[3]: Text[45,46] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p></p><pre><code>a</code></pre><span></span>

```

## prints {"mode":"minify"}: code

```
<p><pre><code>a</code></pre><span></span>

```
