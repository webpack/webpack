## tokenizes: tokens

```
open[0,5|1,4] text[5,6] open[6,11|7,10] text[11,14] close[14,20|16,19] close[20,26|22,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="pre" name[1,4] content[5,20] startTag[0,5] endTag[20,26]
        childNodes: Element[6,20] name="pre" name[7,10] content[11,14] startTag[6,11] endTag[14,20]
          childNodes: Text[11,14] value="\nx"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<pre>
<pre>

x</pre></pre>
```

## prints {"mode":"minify"}: code

```
<pre><pre>

x</pre></pre>
```
