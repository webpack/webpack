## tokenizes: tokens

```
attr[7,12|14,15|13,14|15,16]' open[0,19|1,4] text[19,22] open[22,25|23,24] text[25,26] close[26,30|28,29] text[30,31] close[31,37|33,36] text[37,38] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,37] name="div" name[1,4] content[19,31] startTag[0,19] endTag[31,37]
        attributes: Attribute[7,16] name="class" value="a" name[7,12] value[14,15]
        childNodes[0]: Text[19,22] value="\n  "
        childNodes[1]: Element[22,30] name="p" name[23,24] content[25,26] startTag[22,25] endTag[26,30]
          childNodes: Text[25,26] value="x"
        childNodes[2]: Text[30,31] value="\n"
      childNodes[1]: Text[37,38] value="\n"
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class='a'>
  <p>x</p>
</div>

```

## prints {"mode":"minify"}: code

```
<div class=a>
  <p>x</p>
</div>

```

## prints {"mode":"minify","source":"in.txt"}: code

```
<div class=a>
  <p>x</p>
</div>

```

## prints {"mode":"copy"}: code

```
<div   class='a'  >
  <p>x</p>
</div>

```
