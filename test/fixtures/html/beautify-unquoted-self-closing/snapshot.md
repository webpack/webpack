## tokenizes: tokens

```
attr[7,17|18,21] open[0,24|1,6|22,23]/ attr[29,32|33,36] open[24,39|25,28|37,38]/ attr[43,53|54,60] open[39,61|40,42] attr[68,78|80,84|79,80|84,85]" open[61,88|62,67|86,87]/ attr[95,101|-1,-1] open[88,104|89,94|102,103]/ text[104,105] open[105,110|106,109] attr[116,121|122,131] open[110,134|111,115|132,133]/ close[134,140|136,139] text[140,141] end=141
```

## parses: tree

```
Document[0,141]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,24] name="input" selfClosing name[1,6] content[24,24] startTag[0,24]
        attributes: Attribute[7,21] name="data-value" value="one" name[7,17] value[18,21]
      childNodes[1]: Element[24,39] name="img" selfClosing name[25,28] content[39,39] startTag[24,39]
        attributes: Attribute[29,36] name="src" value="two" name[29,32] value[33,36]
      childNodes[2]: Element[39,61] name="br" selfClosing name[40,42] content[61,61] startTag[39,61]
        attributes: Attribute[43,60] name="data-value" value="three/" name[43,53] value[54,60]
      childNodes[3]: Element[61,88] name="input" selfClosing name[62,67] content[88,88] startTag[61,88]
        attributes: Attribute[68,85] name="data-value" value="four" name[68,78] value[80,84]
      childNodes[4]: Element[88,104] name="input" selfClosing name[89,94] content[104,104] startTag[88,104]
        attributes: Attribute[95,101] name="hidden" name[95,101]
      childNodes[5]: Text[104,105] value="\n"
      childNodes[6]: Element[105,140] name="svg" svg name[106,109] content[110,134] startTag[105,110] endTag[134,140]
        childNodes: Element[110,134] name="rect" svg selfClosing name[111,115] content[134,134] startTag[110,134]
          attributes: Attribute[116,131] name="style" value="color:red" name[116,121] value[122,131]
      childNodes[7]: Text[140,141] value="\n"
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input data-value="one" /><img src="two" /><br data-value="three/" /><input
  data-value="four"
/><input hidden />
<svg><rect style="color:red" /></svg>

```

## prints {"mode":"minify"}: code

```
<input data-value=one><img src=two><br data-value=three/><input data-value=four><input hidden>
<svg><rect style=color:red /></svg>

```

## prints {"mode":"beautify","printWidth":120}: code

```
<input data-value="one" /><img src="two" /><br data-value="three/" /><input data-value="four" /><input hidden />
<svg><rect style="color:red" /></svg>

```

## prints {"mode":"beautify","printWidth":10}: code

```
<input
  data-value="one"
/><img
  src="two"
/><br
  data-value="three/"
/><input
  data-value="four"
/><input
  hidden
/>
<svg
  ><rect
    style="color:red"
  /></svg
>

```

## prints {"mode":"copy"}: code

```
<input data-value=one /><img src=two /><br data-value=three/><input data-value="four" /><input hidden />
<svg><rect style=color:red /></svg>

```
