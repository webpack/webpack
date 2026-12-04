## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,46|41,45] attr[52,54|56,57|55,56|57,58]" attr[59,60|62,66|61,62|66,67]" attr[68,73|75,85|74,75|85,86]" open[46,88|47,51|86,87]/ attr[94,96|98,99|97,98|99,100]" attr[101,102|104,108|103,104|108,109]" attr[110,120|122,129|121,122|129,130]" open[88,132|89,93|130,131]/ close[132,139|134,138] attr[144,148|150,152|149,150|152,153]" open[139,155|140,143|153,154]/ attr[160,164|166,168|165,166|168,169]" open[155,171|156,159|169,170]/ close[171,177|173,176] text[177,178] end=178
```

## parses: tree

```
Document[0,178]
  childNodes: Element[0,177] name="svg" name[1,4] content[40,171] startTag[0,40] endTag[171,177]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,139] name="defs" name[41,45] content[46,132] startTag[40,46] endTag[132,139]
      childNodes[0]: Element[46,88] name="path" selfClosing name[47,51] content[88,88] startTag[46,88]
        attributes[0]: Attribute[52,58] name="id" value="p" name[52,54] value[56,57]
        attributes[1]: Attribute[59,67] name="d" value="M1 1" name[59,60] value[62,66]
        attributes[2]: Attribute[68,86] name="style" value="stroke:red" name[68,73] value[75,85]
      childNodes[1]: Element[88,132] name="path" selfClosing name[89,93] content[132,132] startTag[88,132]
        attributes[0]: Attribute[94,100] name="id" value="q" name[94,96] value[98,99]
        attributes[1]: Attribute[101,109] name="d" value="M1 1" name[101,102] value[104,108]
        attributes[2]: Attribute[110,130] name="marker-end" value="url(#m)" name[110,120] value[122,129]
    childNodes[1]: Element[139,155] name="use" selfClosing name[140,143] content[155,155] startTag[139,155]
      attributes: Attribute[144,153] name="href" value="#p" name[144,148] value[150,152]
    childNodes[2]: Element[155,171] name="use" selfClosing name[156,159] content[171,171] startTag[155,171]
      attributes: Attribute[160,169] name="href" value="#q" name[160,164] value[166,168]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><path id="p" d="M1 1" style="stroke:red"/><path id="q" d="M1 1" marker-end="url(#m)"/></defs><use href="#p"/><use href="#q"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"removeHiddenSvgElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><path id="p" d="M1 1" style="stroke:red"/><path id="q" d="M1 1" marker-end="url(#m)"/></defs><use href="#p"/><use href="#q"/></svg>
```
