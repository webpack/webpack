## tokenizes: tokens

```
open[0,5|1,4] open[5,10|6,9] comment[10,18|14,15|10,14]<!-- text[18,23] close[23,29|25,28] close[29,35|31,34] end=35
```

## parses: tree

```
Document[0,35]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,35] name="div" name[1,4] content[5,29] startTag[0,5] endTag[29,35]
        childNodes: Element[5,29] name="pre" name[6,9] content[10,23] startTag[5,10] endTag[23,29]
          childNodes[0]: Comment[10,18] value="c"
          childNodes[1]: Text[18,23] value="\nkeep"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div><pre><!--c-->
keep</pre></div>
```

## prints {"mode":"minify"}: code

```
<div><pre>

keep</pre></div>
```
