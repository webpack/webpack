## tokenizes: tokens

```
attr[8,12|14,29|13,14|29,30]" open[0,31|1,7] text[31,38] close[38,47|40,46] open[47,55|48,54] text[55,62] close[62,71|64,70] end=71
```

## parses: tree

```
Document[0,71]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,47] name="script" name[1,7] content[31,38] startTag[0,31] endTag[38,47]
        attributes: Attribute[8,30] name="type" value="text/javascript" name[8,12] value[14,29]
        childNodes: Text[31,38] value="var a=1"
      childNodes[1]: Element[47,71] name="script" name[48,54] content[55,62] startTag[47,55] endTag[62,71]
        childNodes: Text[55,62] value="var b=2"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,31]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script type="text/javascript">var a=1</script><script>var b=2</script>
```

## prints {"mode":"minify"}: code

```
<script type=text/javascript>var a=1</script><script>var b=2</script>
```

## prints {"mode":"minify","removeRedundantAttributes":"all","mergeScripts":true}: code

```
<script>var a=1
;var b=2</script>
```
