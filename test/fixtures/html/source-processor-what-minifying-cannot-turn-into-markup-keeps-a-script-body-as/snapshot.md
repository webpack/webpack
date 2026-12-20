## tokenizes: tokens

```
open[0,8|1,7] text[8,30] close[30,39|32,38] attr[42,48|49,53] open[39,54|40,41] text[54,55] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,39] name="script" name[1,7] content[8,30] startTag[0,8] endTag[30,39]
        childNodes: Text[8,30] value="x=\"<!-\"+\"-<scr\"+\"ipt>\""
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[39,55] name="p" name[40,41] content[54,55] startTag[39,54]
        attributes: Attribute[42,53] name="data-x" value="MARK" name[42,48] value[49,53]
        childNodes: Text[54,55] value="x"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<script>x="<!-"+"-<scr"+"ipt>"</script><p data-x="MARK">x</p>
```

## prints {"mode":"minify"}: code

```
<script>x="<!-"+"-<scr"+"ipt>"</script><p data-x=MARK>x
```

## prints {"mode":"minify","renderEmbeddedSource":{"name":"answers","options":{"javascript/script":"x=\"<!--<script>\""}}}: code

```
<script>x="<!-"+"-<scr"+"ipt>"</script><p data-x=MARK>x
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: code

```
<script>x="<!-"+"-<scr"+"ipt>"</script><p data-x=MARK>x
```

## prints {"mode":"minify","renderEmbeddedSource":"offers"}: offers

```
javascript/script:"x=\"<!-\"+\"-<scr\"+\"ipt>\""
```

## prints {"mode":"copy"}: code

```
<script>x="<!-"+"-<scr"+"ipt>"</script><p data-x=MARK>x
```
