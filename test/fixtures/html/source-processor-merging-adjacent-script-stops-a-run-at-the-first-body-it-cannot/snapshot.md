## tokenizes: tokens

```
open[0,8|1,7] text[8,11] close[11,20|13,19] open[20,28|21,27] text[28,31] close[31,40|33,39] open[40,48|41,47] text[48,61] close[61,70|63,69] open[70,78|71,77] text[78,81] close[81,90|83,89] end=90
```

## parses: tree

```
Document[0,90]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,20] name="script" name[1,7] content[8,11] startTag[0,8] endTag[11,20]
        childNodes: Text[8,11] value="a()"
      childNodes[1]: Element[20,40] name="script" name[21,27] content[28,31] startTag[20,28] endTag[31,40]
        childNodes: Text[28,31] value="b()"
      childNodes[2]: Element[40,70] name="script" name[41,47] content[48,61] startTag[40,48] endTag[61,70]
        childNodes: Text[48,61] value="var s = 'open"
      childNodes[3]: Element[70,90] name="script" name[71,77] content[78,81] startTag[70,78] endTag[81,90]
        childNodes: Text[78,81] value="c()"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script
  >a()</script
><script>b()</script><script>var s = 'open</script><script>c()</script>
```

## prints {"mode":"minify","mergeScripts":true}: code

```
<script>a()
;b()</script><script>var s = 'open</script><script>c()</script>
```

## prints {"mode":"minify"}: code

```
<script>a()</script><script>b()</script><script>var s = 'open</script><script>c()</script>
```

## prints {"mode":"copy"}: code

```
<script>a()</script><script>b()</script><script>var s = 'open</script><script>c()</script>
```
