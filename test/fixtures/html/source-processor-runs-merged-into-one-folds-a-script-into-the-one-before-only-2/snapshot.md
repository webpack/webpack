## tokenizes: tokens

```
open[0,3|1,2] open[3,11|4,10] text[11,14] close[14,23|16,22] comment[23,31|27,28|23,27]<!-- open[31,39|32,38] text[39,42] close[42,51|44,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,51] name="p" name[1,2] content[3,51] startTag[0,3]
        childNodes[0]: Element[3,23] name="script" name[4,10] content[11,14] startTag[3,11] endTag[14,23]
          childNodes: Text[11,14] value="a()"
        childNodes[1]: Comment[23,31] value="x"
        childNodes[2]: Element[31,51] name="script" name[32,38] content[39,42] startTag[31,39] endTag[42,51]
          childNodes: Text[39,42] value="b()"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p><script>a()</script><!--x--><script>b()</script></p>
```

## prints {"mode":"minify"}: code

```
<p><script>a()</script><script>b()</script>
```

## prints {"mode":"minify","mergeScripts":true,"transforms":{"comments":true}}: code

```
<p><script>a()</script><!--x--><script>b()</script>
```

## prints {"mode":"copy"}: code

```
<p><script>a()</script><!--x--><script>b()</script>
```
