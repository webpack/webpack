## tokenizes: tokens

```
open[0,9|1,8] open[9,12|10,11] open[12,20|13,19] close[20,30|22,29] text[30,31] end=31
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,31] name="marquee" name[1,8] content[9,31] startTag[0,9]
        childNodes: Element[9,31] name="b" name[10,11] content[12,31] startTag[9,12]
          childNodes: Element[12,31] name="select" name[13,19] content[20,31] startTag[12,20]
            childNodes: Text[30,31] value="x"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag warning[20,30]:unexpected-end-tag warning[31,31]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<marquee><b><select>x</select></b></marquee>
```

## prints {"mode":"beautify"}: code

```
<marquee><b><select>x</select></b></marquee>
```
