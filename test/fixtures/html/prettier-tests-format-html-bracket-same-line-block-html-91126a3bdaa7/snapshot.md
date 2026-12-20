## tokenizes: tokens

```
attr[5,24|26,86|25,26|86,87]" open[0,88|1,4] text[88,94] close[94,100|96,99] text[100,101] attr[106,125|127,187|126,127|187,188]" open[101,189|102,105] close[189,195|191,194] text[195,196] attr[201,206|208,209|207,208|209,210]" open[196,211|197,200] text[211,217] close[217,223|219,222] text[223,224] attr[229,234|236,237|235,236|237,238]" open[224,239|225,228] text[239,243] close[243,249|245,248] text[249,250] end=250
```

## parses: tree

```
Document[0,250]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,100] name="div" name[1,4] content[88,94] startTag[0,88] endTag[94,100]
        attributes: Attribute[5,87] name="long_long_attribute" value="long_long_long_long_long_long_long_long_long_long_long_value" name[5,24] value[26,86]
        childNodes: Text[88,94] value="\ntext\n"
      childNodes[1]: Text[100,101] value="\n"
      childNodes[2]: Element[101,195] name="div" name[102,105] content[189,189] startTag[101,189] endTag[189,195]
        attributes: Attribute[106,188] name="long_long_attribute" value="long_long_long_long_long_long_long_long_long_long_long_value" name[106,125] value[127,187]
      childNodes[3]: Text[195,196] value="\n"
      childNodes[4]: Element[196,223] name="div" name[197,200] content[211,217] startTag[196,211] endTag[217,223]
        attributes: Attribute[201,210] name="class" value="a" name[201,206] value[208,209]
        childNodes: Text[211,217] value="\ntext\n"
      childNodes[5]: Text[223,224] value="\n"
      childNodes[6]: Element[224,249] name="div" name[225,228] content[239,243] startTag[224,239] endTag[243,249]
        attributes: Attribute[229,238] name="class" value="a" name[229,234] value[236,237]
        childNodes: Text[239,243] value="text"
      childNodes[7]: Text[249,250] value="\n"
```

## parses: errors

```
warning[0,88]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div
  long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value"
>
text
</div>
<div
  long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value"
></div>
<div class="a">
text
</div>
<div class="a">text</div>

```

## prints {"mode":"minify"}: code

```
<div long_long_attribute=long_long_long_long_long_long_long_long_long_long_long_value>
text
</div>
<div long_long_attribute=long_long_long_long_long_long_long_long_long_long_long_value></div>
<div class=a>
text
</div>
<div class=a>text</div>

```

## prints {"mode":"copy"}: code

```
<div long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value">
text
</div>
<div long_long_attribute="long_long_long_long_long_long_long_long_long_long_long_value"></div>
<div class="a">
text
</div>
<div class="a">text</div>

```
