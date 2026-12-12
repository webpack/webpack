## tokenizes: tokens

```
comment[0,32|4,29|0,4]<!-- text[32,33] attr[38,43|45,71|44,45|71,72]" open[33,73|34,37] text[73,74] comment[74,95|78,92|74,78]<!-- text[95,96] open[96,99|97,98] text[99,100] comment[100,121|104,118|100,104]<!-- text[121,122] comment[122,156|126,153|122,126]<!-- text[156,157] attr[163,168|170,171|169,170|171,172]" attr[173,179|181,182|180,181|182,183]" open[157,185|158,162|183,184]/ text[185,186] close[186,190|188,189] text[190,191] comment[191,217|195,214|191,195]<!-- text[217,218] close[218,224|220,223] text[224,225] comment[225,248|229,245|225,229]<!-- text[248,249] end=249
```

## parses: tree

```
Document[0,249]
  childNodes[0]: Comment[0,32] value="! Icons v1 - MIT License "
  childNodes[1]: Element[33,224] name="svg" name[34,37] content[73,218] startTag[33,73] endTag[218,224]
    attributes: Attribute[38,72] name="xmlns" value="http://www.w3.org/2000/svg" name[38,43] value[45,71]
    childNodes[0]: Text[73,74] value="\n"
    childNodes[1]: Comment[74,95] value=" @license MIT "
    childNodes[2]: Text[95,96] value="\n"
    childNodes[3]: Element[96,190] name="g" name[97,98] content[99,186] startTag[96,99] endTag[186,190]
      childNodes[0]: Text[99,100] value="\n"
      childNodes[1]: Comment[100,121] value="@preserve kept"
      childNodes[2]: Text[121,122] value="\n"
      childNodes[3]: Comment[122,156] value=" ! a space first, so inert "
      childNodes[4]: Text[156,157] value="\n"
      childNodes[5]: Element[157,185] name="rect" selfClosing name[158,162] content[185,185] startTag[157,185]
        attributes[0]: Attribute[163,172] name="width" value="1" name[163,168] value[170,171]
        attributes[1]: Attribute[173,183] name="height" value="1" name[173,179] value[181,182]
      childNodes[6]: Text[185,186] value="\n"
    childNodes[4]: Text[190,191] value="\n"
    childNodes[5]: Comment[191,217] value=" inert, so dropped "
    childNodes[6]: Text[217,218] value="\n"
  childNodes[2]: Comment[225,248] value="!trailing banner"
```

## prints {"mode":"beautify"}: code

```
<!--! Icons v1 - MIT License --><svg xmlns="http://www.w3.org/2000/svg">
<!-- @license MIT -->
<g>
<!--@preserve kept-->
<!-- ! a space first, so inert -->
<rect width="1" height="1"/>
</g>
<!-- inert, so dropped -->
</svg><!--!trailing banner-->
```

## prints {"mode":"minify"}: code

```
<!--! Icons v1 - MIT License --><svg xmlns="http://www.w3.org/2000/svg">
<!-- @license MIT -->
<g>
<!--@preserve kept-->

<rect width="1" height="1"/>
</g>

</svg><!--!trailing banner-->
```

## prints {"mode":"copy"}: code

```
<!--! Icons v1 - MIT License -->
<svg xmlns="http://www.w3.org/2000/svg">
<!-- @license MIT -->
<g>
<!--@preserve kept-->
<!-- ! a space first, so inert -->
<rect width="1" height="1"/>
</g>
<!-- inert, so dropped -->
</svg>
<!--!trailing banner-->

```
