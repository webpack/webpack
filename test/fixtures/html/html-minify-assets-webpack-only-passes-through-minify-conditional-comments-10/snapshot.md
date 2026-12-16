## tokenizes: tokens

```
attr[3,8|9,10] open[0,11|1,2] text[11,12] close[12,16|14,15] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="i" name[1,2] content[11,12] startTag[0,11] endTag[12,16]
        attributes: Attribute[3,10] name="class" value="y" name[3,8] value[9,10]
        childNodes: Text[11,12] value="2"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<i class="y">2</i>
```

## prints {"mode":"minify"}: code

```
<i class=y>2</i>
```

## prints {"mode":"copy"}: code

```
<i class=y>2</i>
```
