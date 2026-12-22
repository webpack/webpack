## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] comment[42,56|46,53|42,46]<!-- open[56,66|57,65] text[66,72] close[72,83|74,82] open[83,86|84,85] text[86,88] close[88,92|90,91] open[92,98|93,97] text[98,100] open[100,111|101,109|109,110]/ text[111,112] close[112,119|114,118] text[119,120] close[120,126|122,125] end=126
```

## parses: tree

```
Document[0,126]
  childNodes: Element[0,126] name="svg" name[1,4] content[40,120] startTag[0,40] endTag[120,126]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value=" \n"
    childNodes[1]: Comment[42,56] value="! keep "
    childNodes[2]: Element[56,83] name="metadata" name[57,65] content[66,72] startTag[56,66] endTag[72,83]
      childNodes: Text[66,72] value=" data "
    childNodes[3]: Element[83,92] name="g" name[84,85] content[86,88] startTag[83,86] endTag[88,92]
      childNodes: Text[86,88] value=" \n"
    childNodes[4]: Element[92,119] name="text" name[93,97] content[98,112] startTag[92,98] endTag[112,119]
      childNodes[0]: Text[98,100] value="]]"
      childNodes[1]: Element[100,111] name="metadata" selfClosing name[101,109] content[111,111] startTag[100,111]
      childNodes[2]: Text[111,112] value=">"
    childNodes[5]: Text[119,120] value=" "
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"> 
<!--! keep --><metadata> data </metadata><g> 
</g><text>]]<metadata/>></text> </svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeSvgMetadata":true,"transforms":{"comments":"all"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><!--! keep --><g/><text>]]&gt;</text></svg>
```
