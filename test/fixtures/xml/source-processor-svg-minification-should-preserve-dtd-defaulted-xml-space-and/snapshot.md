## tokenizes: tokens

```
doctype[0,71|10,13|-1,-1|-1,-1|15,69] attr[76,81|83,109|82,83|109,110]" open[71,111|72,75] text[111,112] open[112,115|113,114] text[115,116] close[116,120|118,119] text[120,121] close[121,127|123,126] end=127
```

## parses: tree

```
Document[0,127]
  childNodes[0]: Doctype[0,71] name="svg"
  childNodes[1]: Element[71,127] name="svg" name[72,75] content[111,121] startTag[71,111] endTag[121,127]
    attributes[0]: Attribute[76,110] name="xmlns" value="http://www.w3.org/2000/svg" name[76,81] value[83,109]
    attributes[1]: Attribute[-1,-1] name="xml:space" value="preserve"
    childNodes[0]: Text[111,112] value=" "
    childNodes[1]: Element[112,120] name="g" name[113,114] content[115,116] startTag[112,115] endTag[116,120]
      childNodes: Text[115,116] value=" "
    childNodes[2]: Text[120,121] value=" "
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ATTLIST svg xml:space (default|preserve) "preserve">]><svg xmlns="http://www.w3.org/2000/svg"> <g> </g> </svg>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<!DOCTYPE svg [<!ATTLIST svg xml:space (default|preserve) "preserve">]><svg xmlns="http://www.w3.org/2000/svg"><g/></svg>
```
