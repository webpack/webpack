## tokenizes: tokens

```
open[0,5|1,4] open[5,10|6,9] open[10,16|11,15] text[16,17] close[17,24|19,23] close[24,30|26,29] close[30,36|32,35] text[36,37] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,36] name="div" name[1,4] content[5,30] startTag[0,5] endTag[30,36]
        childNodes: Element[5,30] name="pre" name[6,9] content[10,24] startTag[5,10] endTag[24,30]
          childNodes: Element[10,24] name="code" name[11,15] content[16,17] startTag[10,16] endTag[17,24]
            childNodes: Text[16,17] value="a"
      childNodes[1]: Text[36,37] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><pre><code>a</code></pre></div>

```
