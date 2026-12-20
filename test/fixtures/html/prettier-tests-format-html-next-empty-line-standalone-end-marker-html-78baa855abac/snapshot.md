## tokenizes: tokens

```
open[0,5|1,4] close[5,12|7,10] text[12,13] open[13,19|14,18] close[19,26|21,25] text[26,27] open[27,32|28,31] close[32,60|34,37] text[60,61] open[61,67|62,66] close[67,74|69,73] text[74,75] open[75,80|76,79] close[80,87|82,85] text[87,89] open[89,95|90,94] close[95,102|97,101] text[102,104] open[104,109|105,108] text[109,112] attr[115,119|121,191|120,121|191,192]" open[112,198|113,114] text[198,210] close[210,217|212,213] text[217,228] close[228,234|230,233] text[234,235] end=235
```

## parses: tree

```
Document[0,235]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,12] name="div" name[1,4] content[5,5] startTag[0,5] endTag[5,12]
      childNodes[1]: Text[12,13] value="\n"
      childNodes[2]: Element[13,26] name="span" name[14,18] content[19,19] startTag[13,19] endTag[19,26]
      childNodes[3]: Text[26,27] value="\n"
      childNodes[4]: Element[27,60] name="div" name[28,31] content[32,32] startTag[27,32] endTag[32,60]
      childNodes[5]: Text[60,61] value="\n"
      childNodes[6]: Element[61,74] name="span" name[62,66] content[67,67] startTag[61,67] endTag[67,74]
      childNodes[7]: Text[74,75] value="\n"
      childNodes[8]: Element[75,87] name="div" name[76,79] content[80,80] startTag[75,80] endTag[80,87]
      childNodes[9]: Text[87,89] value="\n\n"
      childNodes[10]: Element[89,102] name="span" name[90,94] content[95,95] startTag[89,95] endTag[95,102]
      childNodes[11]: Text[102,104] value="\n\n"
      childNodes[12]: Element[104,234] name="div" name[105,108] content[109,228] startTag[104,109] endTag[228,234]
        childNodes[0]: Text[109,112] value="\n  "
        childNodes[1]: Element[112,217] name="a" name[113,114] content[198,210] startTag[112,198] endTag[210,217]
          attributes: Attribute[115,192] name="href" value="#123123123123123131231312321312312312312312312312312313123123123123123" name[115,119] value[121,191]
          childNodes: Text[198,210] value="123123123123"
        childNodes[2]: Text[217,228] value="\n\n  123123\n"
      childNodes[13]: Text[234,235] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div></div>
<span></span>
<div></div>
<span></span>
<div></div>

<span></span>

<div>
  <a
    href="#123123123123123131231312321312312312312312312312312313123123123123123"
    >123123123123</a
  >

  123123
</div>

```

## prints {"mode":"minify"}: code

```
<div></div>
<span></span>
<div></div>
<span></span>
<div></div>

<span></span>

<div>
  <a href=#123123123123123131231312321312312312312312312312312313123123123123123>123123123123</a>

  123123
</div>

```

## prints {"mode":"copy"}: code

```
<div></div
>
<span></span>
<div></div
    
    
           >
<span></span>
<div></div
>

<span></span>

<div>
  <a href="#123123123123123131231312321312312312312312312312312313123123123123123"
    >123123123123</a
  >

  123123
</div>

```
