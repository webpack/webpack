## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,87] close[87,95|89,94] attr[101,106|108,109|107,108|109,110]" open[95,112|96,100|110,111]/ close[112,118|114,117] text[118,119] end=119
```

## parses: tree

```
Document[0,119]
  childNodes: Element[0,118] name="svg" name[1,4] content[40,112] startTag[0,40] endTag[112,118]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,95] name="style" name[41,46] content[47,87] startTag[40,47] endTag[87,95]
      childNodes: Text[47,87] value="@media print{.a{fill:red}}.a{stroke:red}"
    childNodes[1]: Element[95,112] name="rect" selfClosing name[96,100] content[112,112] startTag[95,112]
      attributes: Attribute[101,110] name="class" value="a" name[101,106] value[108,109]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>@media print{.a{fill:red}}.a{stroke:red}</style><rect class="a"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>@media print{.a{fill:red}}.a{stroke:red}</style><rect class="a"/></svg>

```
