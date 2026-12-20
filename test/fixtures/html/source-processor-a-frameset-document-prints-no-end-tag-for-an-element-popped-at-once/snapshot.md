## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,25|17,24] close[25,32|27,31] open[32,42|33,41] open[42,49|43,48] attr[56,59|60,61] open[49,62|50,55] close[62,73|64,72] text[73,74] end=74
```

## parses: tree

```
Document[0,74]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,25] name="head" name[1,5] content[6,25] startTag[0,6]
      childNodes[0]: Element[6,16] name="basefont" selfClosing name[7,15] content[16,16] startTag[6,16]
      childNodes[1]: Element[16,25] name="bgsound" selfClosing name[17,24] content[25,25] startTag[16,25]
    childNodes[1]: Element[32,62] name="frameset" name[33,41] content[42,62] startTag[32,42]
      childNodes[0]: Element[42,49] name="frame" selfClosing name[43,48] content[49,49] startTag[42,49]
      childNodes[1]: Element[49,62] name="frame" selfClosing name[50,55] content[62,62] startTag[49,62]
        attributes: Attribute[56,61] name="src" value="b" name[56,59] value[60,61]
    childNodes[2]: Text[73,74] value="\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<head><basefont><bgsound></head><frameset><frame><frame src="b"></frameset>

```

## prints {"mode":"minify"}: code

```
<head><basefont><bgsound></head><frameset><frame><frame src=b></frameset>
```

## prints {"mode":"copy"}: code

```
<head><basefont><bgsound></head><frameset><frame><frame src=b></frameset>

```
