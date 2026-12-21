## tokenizes: tokens

```
open[0,5|1,4] attr[11,13|15,16|14,15|16,17]" attr[18,20|22,23|21,22|23,24]" open[5,26|6,10|24,25]/ close[26,32|28,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="svg" svg name[1,4] content[5,26] startTag[0,5] endTag[26,32]
        childNodes: Element[5,26] name="rect" svg selfClosing name[6,10] content[26,26] startTag[5,26]
          attributes[0]: Attribute[11,17] name="zz" value="1" name[11,13] value[15,16]
          attributes[1]: Attribute[18,24] name="aa" value="2" name[18,20] value[22,23]
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg><rect zz="1" aa="2" /></svg>
```

## prints {"mode":"minify"}: code

```
<svg><rect zz=1 aa=2 /></svg>
```

## prints {"mode":"minify","sortAttributes":true}: code

```
<svg><rect zz=1 aa=2 /></svg>
```

## prints {"mode":"copy"}: code

```
<svg><rect zz="1" aa="2"/></svg>
```
