## tokenizes: tokens

```
doctype[0,58|10,13|-1,-1|-1,-1|15,56] attr[63,68|70,96|69,70|96,97]" open[58,98|59,62] open[98,102|99,100|100,101]/ attr[108,120|122,129|121,122|129,130]" open[102,132|103,107|130,131]/ close[132,138|134,137] end=138
```

## parses: tree

```
Document[0,138]
  childNodes[0]: Doctype[0,58] name="svg"
  childNodes[1]: Element[58,138] name="svg" name[59,62] content[98,132] startTag[58,98] endTag[132,138]
    attributes: Attribute[63,97] name="xmlns" value="http://www.w3.org/2000/svg" name[63,68] value[70,96]
    childNodes[0]: Element[98,102] name="g" selfClosing name[99,100] content[102,102] startTag[98,102]
      attributes: Attribute[-1,-1] name="stroke-width" value="0002.00"
    childNodes[1]: Element[102,132] name="path" selfClosing name[103,107] content[132,132] startTag[102,132]
      attributes: Attribute[108,130] name="stroke-width" value="0002.00" name[108,120] value[122,129]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ATTLIST g stroke-width CDATA "0002.00">]><svg xmlns="http://www.w3.org/2000/svg"><g/><path stroke-width="0002.00"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<!DOCTYPE svg [<!ATTLIST g stroke-width CDATA "0002.00">]><svg xmlns="http://www.w3.org/2000/svg"><g/><path stroke-width="2"/></svg>
```
