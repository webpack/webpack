## tokenizes: tokens

```
attr[3,8|10,11|9,10|11,12]" open[0,13|1,2] text[13,14] open[14,17|15,16] text[17,18] close[18,22|20,21] text[22,23] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,13] name="b" name[1,2] content[13,13] startTag[0,13]
        attributes: Attribute[3,12] name="class" value="x" name[3,8] value[10,11]
        childNodes: Text[13,14] value="1"
      childNodes[1]: Element[14,23] name="p" name[15,16] content[17,23] startTag[14,17]
        childNodes[0]: Element[0,22] name="b"
          attributes: Attribute[-1,-1] name="class" value="x"
          childNodes: Text[17,18] value="2"
        childNodes[1]: Text[22,23] value="3"
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag warning[18,22]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<b class="x">1</b><p><b class="x">2</b>3</p>
```

## prints {"mode":"minify"}: code

```
<b class=x>1</b><p><b class=x>2</b>3
```

## prints {"mode":"copy"}: code

```
<b class="x">1<p>2</b>3
```
