## tokenizes: tokens

```
open[0,9|1,8] text[9,49] close[49,59|51,58] text[59,61] attr[70,79|81,83|80,81|83,84]" open[61,85|62,69] text[85,125] close[125,135|127,134] text[135,137] attr[148,157|159,163|158,159|163,164]" attr[167,172|174,177|173,174|177,178]" attr[181,187|189,192|188,189|192,193]" attr[196,204|206,215|205,206|215,216]" attr[219,224|226,238|225,226|238,239]" open[137,240|138,145] text[240,243] attr[252,260|262,271|261,262|271,272]" open[243,273|244,251] text[273,296] close[296,306|298,305] text[306,307] close[307,317|309,316] text[317,318] end=318
```

## parses: tree

```
Document[0,318]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,59] name="marquee" name[1,8] content[9,49] startTag[0,9] endTag[49,59]
        childNodes: Text[9,49] value="This text will scroll from right to left"
      childNodes[1]: Text[59,61] value="\n\n"
      childNodes[2]: Element[61,135] name="marquee" name[62,69] content[85,125] startTag[61,85] endTag[125,135]
        attributes: Attribute[70,84] name="direction" value="up" name[70,79] value[81,83]
        childNodes: Text[85,125] value="This text will scroll from bottom to top"
      childNodes[3]: Text[135,137] value="\n\n"
      childNodes[4]: Element[137,317] name="marquee" name[138,145] content[240,307] startTag[137,240] endTag[307,317]
        attributes[0]: Attribute[148,164] name="direction" value="down" name[148,157] value[159,163]
        attributes[1]: Attribute[167,178] name="width" value="250" name[167,172] value[174,177]
        attributes[2]: Attribute[181,193] name="height" value="200" name[181,187] value[189,192]
        attributes[3]: Attribute[196,216] name="behavior" value="alternate" name[196,204] value[206,215]
        attributes[4]: Attribute[219,239] name="style" value="border:solid" name[219,224] value[226,238]
        childNodes[0]: Text[240,243] value="\n  "
        childNodes[1]: Element[243,306] name="marquee" name[244,251] content[273,296] startTag[243,273] endTag[296,306]
          attributes: Attribute[252,272] name="behavior" value="alternate" name[252,260] value[262,271]
          childNodes: Text[273,296] value=" This text will bounce "
        childNodes[2]: Text[306,307] value="\n"
      childNodes[5]: Text[317,318] value="\n"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<marquee>This text will scroll from right to left</marquee>

<marquee direction="up">This text will scroll from bottom to top</marquee>

<marquee
  direction="down"
  width="250"
  height="200"
  behavior="alternate"
  style="border:solid"
>
  <marquee behavior="alternate"> This text will bounce </marquee>
</marquee>

```

## prints {"mode":"minify"}: code

```
<marquee>This text will scroll from right to left</marquee>

<marquee direction=up>This text will scroll from bottom to top</marquee>

<marquee direction=down width=250 height=200 behavior=alternate style=border:solid>
  <marquee behavior=alternate> This text will bounce </marquee>
</marquee>

```

## prints {"mode":"copy"}: code

```
<marquee>This text will scroll from right to left</marquee>

<marquee direction="up">This text will scroll from bottom to top</marquee>

<marquee
  direction="down"
  width="250"
  height="200"
  behavior="alternate"
  style="border:solid">
  <marquee behavior="alternate"> This text will bounce </marquee>
</marquee>

```
