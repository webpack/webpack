## tokenizes: tokens

```
attr[5,11|13,33|12,13|33,34]" attr[35,38|40,45|39,40|45,46]" open[0,47|1,4] attr[52,58|60,83|59,60|83,84]" open[47,85|48,51] attr[90,96|98,109|97,98|109,110]" open[85,111|86,89] end=111
```

## parses: tree

```
Document[0,111]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,47] name="img" selfClosing name[1,4] content[47,47] startTag[0,47]
        attributes[0]: Attribute[5,34] name="srcset" value="a.png 1x,   b.png 2x" name[5,11] value[13,33]
        attributes[1]: Attribute[35,46] name="src" value="a.png" name[35,38] value[40,45]
      childNodes[1]: Element[47,85] name="img" selfClosing name[48,51] content[85,85] startTag[47,85]
        attributes: Attribute[52,84] name="srcset" value="  bare.png  ,  n.png 2x" name[52,58] value[60,83]
      childNodes[2]: Element[85,111] name="img" selfClosing name[86,89] content[111,111] startTag[85,111]
        attributes: Attribute[90,110] name="srcset" value="bad 100w 2x" name[90,96] value[98,109]
```

## parses: errors

```
warning[0,47]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img srcset="a.png 1x, b.png 2x" src="a.png" /><img
  srcset="bare.png, n.png 2x"
/><img srcset="bad 100w 2x" />
```

## prints {"mode":"minify"}: code

```
<img srcset="a.png 1x,b.png 2x" src=a.png><img srcset="bare.png, n.png 2x"><img srcset="bad 100w 2x">
```

## prints {"mode":"copy"}: code

```
<img srcset="a.png 1x,   b.png 2x" src="a.png"><img srcset="  bare.png  ,  n.png 2x"><img srcset="bad 100w 2x">
```
