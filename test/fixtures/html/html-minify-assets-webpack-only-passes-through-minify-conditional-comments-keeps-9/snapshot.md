## tokenizes: tokens

```
attr[4,9|11,12|10,11|12,13]" open[0,15|1,2] text[15,16] close[16,20|18,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="p" name[1,2] content[15,16] startTag[0,15] endTag[16,20]
        attributes: Attribute[4,13] name="class" value="a" name[4,9] value[11,12]
        childNodes: Text[15,16] value="a"
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p class="a">a</p>
```

## prints {"mode":"minify"}: code

```
<p class=a>a
```

## prints {"mode":"copy"}: code

```
<p  class="a" >a</p>
```
