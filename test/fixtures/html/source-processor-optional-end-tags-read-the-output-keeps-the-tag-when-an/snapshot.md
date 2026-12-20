## tokenizes: tokens

```
open[0,5|1,4] open[5,9|6,8] open[9,13|10,12] text[13,14] close[14,19|16,18] text[19,20] open[20,24|21,23] text[24,25] close[25,30|27,29] close[30,35|32,34] close[35,41|37,40] end=41
```

## parses: tree

```
Document[0,41]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,41] name="pre" name[1,4] content[5,35] startTag[0,5] endTag[35,41]
        childNodes: Element[5,35] name="ul" name[6,8] content[9,30] startTag[5,9] endTag[30,35]
          childNodes[0]: Element[9,19] name="li" name[10,12] content[13,14] startTag[9,13] endTag[14,19]
            childNodes: Text[13,14] value="a"
          childNodes[1]: Text[19,20] value="\n"
          childNodes[2]: Element[20,30] name="li" name[21,23] content[24,25] startTag[20,24] endTag[25,30]
            childNodes: Text[24,25] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<pre><ul><li>a</li>
<li>b</li></ul></pre>
```

## prints {"mode":"minify"}: code

```
<pre><ul><li>a</li>
<li>b</ul></pre>
```

## prints {"mode":"minify","collapseWhitespace":"all"}: code

```
<pre><ul><li>a</li>
<li>b</ul></pre>
```
