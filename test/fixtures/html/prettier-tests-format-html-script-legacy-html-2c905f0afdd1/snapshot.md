## tokenizes: tokens

```
text[0,1] open[1,9|2,8] text[9,28] close[28,37|30,36] text[37,39] open[39,47|40,46] text[47,68] close[68,77|70,76] text[77,78] end=78
```

## parses: tree

```
Document[0,78]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[1,37] name="script" name[2,8] content[9,28] startTag[1,9] endTag[28,37]
        childNodes: Text[9,28] value="\n<!--\nalert(1)\n-->\n"
      childNodes[1]: Text[37,39] value="\n\n"
      childNodes[2]: Element[39,77] name="script" name[40,46] content[47,68] startTag[39,47] endTag[68,77]
        childNodes: Text[47,68] value="\n<!--\nalert(2)\n//-->\n"
      childNodes[3]: Text[77,78] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[1,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>
<!--
alert(1)
-->
</script>

<script>
<!--
alert(2)
//-->
</script>

```

## prints {"mode":"minify"}: code

```
<script>
<!--
alert(1)
-->
</script><script>
<!--
alert(2)
//-->
</script>
```

## prints {"mode":"copy"}: code

```

<script>
<!--
alert(1)
-->
</script>

<script>
<!--
alert(2)
//-->
</script>

```
