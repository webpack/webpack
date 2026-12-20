## tokenizes: tokens

```
attr[3,8|9,10] open[0,11|1,2] text[11,12] attr[15,20|22,25|21,22|25,26]" open[12,27|13,14] text[27,28] attr[31,36|38,41|37,38|41,42]' open[28,43|29,30] text[43,44] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,12] name="p" name[1,2] content[11,12] startTag[0,11]
        attributes: Attribute[3,10] name="class" value="a" name[3,8] value[9,10]
        childNodes: Text[11,12] value="x"
      childNodes[1]: Element[12,28] name="p" name[13,14] content[27,28] startTag[12,27]
        attributes: Attribute[15,26] name="class" value="a'b" name[15,20] value[22,25]
        childNodes: Text[27,28] value="y"
      childNodes[2]: Element[28,44] name="p" name[29,30] content[43,44] startTag[28,43]
        attributes: Attribute[31,42] name="class" value="a\"b" name[31,36] value[38,41]
        childNodes: Text[43,44] value="z"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p class="a">x</p><p class="a'b">y</p><p class='a"b'>z</p>
```

## prints {"mode":"minify"}: code

```
<p class=a>x<p class="a'b">y<p class='a"b'>z
```

## prints {"mode":"copy"}: code

```
<p class=a>x<p class="a'b">y<p class='a"b'>z
```
