## tokenizes: tokens

```
comment[0,38|4,35|0,4]<!-- text[38,39] attr[44,49|51,77|50,51|77,78]" open[39,79|40,43] text[79,80] comment[80,120|84,117|80,84]<!-- text[120,121] comment[121,147|125,144|121,125]<!-- text[147,148] comment[148,164|152,161|148,152]<!-- text[164,165] attr[171,176|178,179|177,178|179,180]" attr[181,187|189,190|188,189|190,191]" open[165,193|166,170|191,192]/ text[193,194] close[194,200|196,199] text[200,201] end=201
```

## parses: tree

```
Document[0,201]
  childNodes[0]: Comment[0,38] value="#include virtual=\"/header.svg\" "
  childNodes[1]: Element[39,200] name="svg" name[40,43] content[79,194] startTag[39,79] endTag[194,200]
    attributes: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    childNodes[0]: Text[79,80] value="\n"
    childNodes[1]: Comment[80,120] value="[if IE]><text>old</text><![endif]"
    childNodes[2]: Text[120,121] value="\n"
    childNodes[3]: Comment[121,147] value=" inert, so dropped "
    childNodes[4]: Text[147,148] value="\n"
    childNodes[5]: Comment[148,164] value="<![endif]"
    childNodes[6]: Text[164,165] value="\n"
    childNodes[7]: Element[165,193] name="rect" selfClosing name[166,170] content[193,193] startTag[165,193]
      attributes[0]: Attribute[171,180] name="width" value="1" name[171,176] value[178,179]
      attributes[1]: Attribute[181,191] name="height" value="1" name[181,187] value[189,190]
    childNodes[8]: Text[193,194] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!--#include virtual="/header.svg" --><svg xmlns="http://www.w3.org/2000/svg">
<!--[if IE]><text>old</text><![endif]-->
<!-- inert, so dropped -->
<!--<![endif]-->
<rect width="1" height="1"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<!--#include virtual="/header.svg" --><svg xmlns="http://www.w3.org/2000/svg">
<!--[if IE]><text>old</text><![endif]-->

<!--<![endif]-->
<rect width="1" height="1"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<!--#include virtual="/header.svg" -->
<svg xmlns="http://www.w3.org/2000/svg">
<!--[if IE]><text>old</text><![endif]-->
<!-- inert, so dropped -->
<!--<![endif]-->
<rect width="1" height="1"/>
</svg>

```
