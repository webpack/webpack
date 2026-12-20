## tokenizes: tokens

```
attr[5,7|9,10|8,9|10,11]" open[0,12|1,4] open[12,15|13,14] text[15,16] close[16,20|18,19] open[20,26|21,25] text[26,27] close[27,34|29,33] open[34,37|35,36] text[37,38] close[38,42|40,41] text[42,46] close[46,52|48,51] text[52,53] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,52] name="div" name[1,4] content[12,46] startTag[0,12] endTag[46,52]
        attributes: Attribute[5,11] name="id" value="p" name[5,7] value[9,10]
        childNodes[0]: Element[12,20] name="p" name[13,14] content[15,16] startTag[12,15] endTag[16,20]
          childNodes: Text[15,16] value="x"
        childNodes[1]: Element[20,34] name="span" name[21,25] content[26,27] startTag[20,26] endTag[27,34]
          childNodes: Text[26,27] value="y"
        childNodes[2]: Element[34,42] name="p" name[35,36] content[37,38] startTag[34,37] endTag[38,42]
          childNodes: Text[37,38] value="z"
        childNodes[3]: Text[42,46] value="tail"
      childNodes[1]: Text[52,53] value="\n"
```

## parses: errors

```
warning[0,12]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div id="p"><p>x</p><span>y</span><p>z</p>tail</div>

```

## prints {"mode":"minify"}: code

```
<div id=p><p>x</p><span>y</span><p>z</p>tail</div>

```
