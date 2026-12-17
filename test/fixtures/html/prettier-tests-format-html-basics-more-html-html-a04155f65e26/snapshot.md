## tokenizes: tokens

```
open[0,6|1,5] text[6,7] open[7,13|8,12] close[13,20|15,19] text[20,21] open[21,27|22,26] text[27,32] attr[35,39|41,42|40,41|42,43]" open[32,44|33,34] text[44,50] close[50,54|52,53] text[54,59] attr[64,70|-1,-1] attr[71,76|78,81|77,78|81,82]" attr[83,85|86,89] open[59,90|60,63] close[90,96|92,95] text[96,97] close[97,104|99,103] text[104,105] close[105,112|107,111] text[112,113] end=113
```

## parses: tree

```
Document[0,113]
  childNodes: Element[0,113] name="html" name[1,5] content[6,113] startTag[0,6]
    childNodes[0]: Element[7,13] name="head" name[8,12] content[13,13] startTag[7,13]
    childNodes[1]: Text[20,21] value="\n"
    childNodes[2]: Element[21,113] name="body" name[22,26] content[27,113] startTag[21,27]
      childNodes[0]: Text[27,32] value="\n    "
      childNodes[1]: Element[32,54] name="a" name[33,34] content[44,50] startTag[32,44] endTag[50,54]
        attributes: Attribute[35,43] name="href" value="#" name[35,39] value[41,42]
        childNodes: Text[44,50] value="Anchor"
      childNodes[2]: Text[54,59] value="\n    "
      childNodes[3]: Element[59,96] name="div" name[60,63] content[90,90] startTag[59,90] endTag[90,96]
        attributes[0]: Attribute[64,70] name="hidden" name[64,70]
        attributes[1]: Attribute[71,82] name="class" value="foo" name[71,76] value[78,81]
        attributes[2]: Attribute[83,89] name="id" value="bar" name[83,85] value[86,89]
      childNodes[4]: Text[96,113] value="\n\n\n"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html>
<head></head>
<body>
    <a href="#">Anchor</a>
    <div hidden class="foo" id="bar"></div>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<head></head><body>
    <a href=#>Anchor</a>
    <div hidden class=foo id=bar></div>


</body></html>
```

## prints {"mode":"copy"}: code

```
<html>
<head></head>
<body>
    <a href="#">Anchor</a>
    <div hidden class="foo" id=bar></div>
</body>
</html>

```
