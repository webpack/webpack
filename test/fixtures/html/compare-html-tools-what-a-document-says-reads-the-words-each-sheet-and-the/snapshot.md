## tokenizes: tokens

```
attr[3,8|10,15|9,10|15,16]" attr[17,22|24,25|23,24|25,26]" open[0,27|1,2] text[27,32] open[32,35|33,34] text[35,38] close[38,42|40,41] text[42,43] close[43,47|45,46] open[47,54|48,53] text[54,76] close[76,84|78,83] open[84,92|85,91] text[92,98] close[98,107|100,106] end=107
```

## parses: tree

```
Document[0,107]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,47] name="p" name[1,2] content[27,43] startTag[0,27] endTag[43,47]
        attributes[0]: Attribute[3,16] name="class" value="  a  " name[3,8] value[10,15]
        attributes[1]: Attribute[17,26] name="title" value="x" name[17,22] value[24,25]
        childNodes[0]: Text[27,32] value="one  "
        childNodes[1]: Element[32,42] name="b" name[33,34] content[35,38] startTag[32,35] endTag[38,42]
          childNodes: Text[35,38] value="two"
        childNodes[2]: Text[42,43] value="\n"
      childNodes[1]: Element[47,84] name="style" name[48,53] content[54,76] startTag[47,54] endTag[76,84]
        childNodes: Text[54,76] value=".a { color : #ff0000 }"
      childNodes[2]: Element[84,107] name="script" name[85,91] content[92,98] startTag[84,92] endTag[98,107]
        childNodes: Text[92,98] value="let  a"
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p class="a" title="x">one  <b>two</b>
</p><style>.a { color : #ff0000 }</style><script>let  a</script>
```

## prints {"mode":"minify"}: code

```
<p class=a title=x>one  <b>two</b>
</p><style>.a { color : #ff0000 }</style><script>let  a</script>
```

## prints {"mode":"copy"}: code

```
<p class="  a  " title="x">one  <b>two</b>
</p><style>.a { color : #ff0000 }</style><script>let  a</script>
```
