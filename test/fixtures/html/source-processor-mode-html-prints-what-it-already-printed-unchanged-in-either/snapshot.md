## tokenizes: tokens

```
attr[5,10|11,12] open[0,13|1,4] text[13,16] open[16,19|17,18] text[19,20] close[20,24|22,23] text[24,25] close[25,31|27,30] text[31,32] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,31] name="div" name[1,4] content[13,25] startTag[0,13] endTag[25,31]
        attributes: Attribute[5,12] name="class" value="a" name[5,10] value[11,12]
        childNodes[0]: Text[13,16] value="\n  "
        childNodes[1]: Element[16,24] name="p" name[17,18] content[19,20] startTag[16,19] endTag[20,24]
          childNodes: Text[19,20] value="x"
        childNodes[2]: Text[24,25] value="\n"
      childNodes[1]: Text[31,32] value="\n"
```

## parses: errors

```
warning[0,13]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="a">
  <p>x</p>
</div>

```

## prints {"mode":"minify"}: code

```
<div class=a>
  <p>x</p>
</div>

```

## prints {"mode":"copy"}: code

```
<div class=a>
  <p>x</p>
</div>

```
