## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[48,52|54,59|53,54|59,60]" attr[61,72|74,74|73,74|74,75]" attr[76,81|83,84|82,83|84,85]" attr[86,92|94,95|93,94|95,96]" open[41,98|42,47|96,97]/ text[98,99] attr[102,106|108,108|107,108|108,109]" attr[110,114|116,116|115,116|116,117]" open[99,119|100,101|117,118]/ text[119,120] close[120,126|122,125] text[126,127] end=127
```

## parses: tree

```
Document[0,127]
  childNodes: Element[0,126] name="svg" name[1,4] content[40,120] startTag[0,40] endTag[120,126]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,98] name="image" selfClosing name[42,47] content[98,98] startTag[41,98]
      attributes[0]: Attribute[48,60] name="href" value="a.png" name[48,52] value[54,59]
      attributes[1]: Attribute[61,75] name="crossorigin" name[61,72] value[74,74]
      attributes[2]: Attribute[76,85] name="width" value="1" name[76,81] value[83,84]
      attributes[3]: Attribute[86,96] name="height" value="1" name[86,92] value[94,95]
    childNodes[2]: Text[98,99] value="\n"
    childNodes[3]: Element[99,119] name="g" selfClosing name[100,101] content[119,119] startTag[99,119]
      attributes[0]: Attribute[102,109] name="lang" name[102,106] value[108,108]
      attributes[1]: Attribute[110,117] name="fill" name[110,114] value[116,116]
    childNodes[4]: Text[119,120] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<image href="a.png" crossorigin="" width="1" height="1"/>
<g lang="" fill=""/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeEmptyAttributes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><image href="a.png" crossorigin="" width="1" height="1"/><g lang=""/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<image href="a.png" crossorigin="" width="1" height="1"/>
<g lang="" fill=""/>
</svg>

```
