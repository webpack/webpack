## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] close[11,18|13,17] text[18,19] open[19,22|20,21] close[22,26|24,25] close[26,32|28,31] end=32
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="pre" name[1,4] content[5,26] startTag[0,5] endTag[26,32]
        childNodes[0]: Element[5,18] name="span" name[6,10] content[11,11] startTag[5,11] endTag[11,18]
        childNodes[1]: Text[18,19] value="x"
        childNodes[2]: Element[19,26] name="s" name[20,21] content[22,22] startTag[19,22] endTag[22,26]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<pre><span></span>x<s></s></pre>
```

## prints {"mode":"minify","removeEmptyElements":true}: code

```
<pre>x</pre>
```

## prints {"mode":"beautify"}: code

```
<pre><span></span>x<s></s></pre>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="pre" name[1,4] content[5,26] startTag[0,5] endTag[26,32]
        childNodes[0]: Element[5,18] name="span" name[6,10] content[11,11] startTag[5,11] endTag[11,18]
        childNodes[1]: Text[18,19] value="x"
        childNodes[2]: Element[19,26] name="s" name[20,21] content[22,22] startTag[19,22] endTag[22,26]
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```
