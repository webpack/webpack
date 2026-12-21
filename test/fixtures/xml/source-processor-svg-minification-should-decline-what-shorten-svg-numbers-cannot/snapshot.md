## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,53|48,49|53,54]" attr[55,64|66,79|65,66|79,80]" open[40,82|41,45|80,81]/ attr[88,89|91,95|90,91|95,96]" attr[97,106|108,126|107,108|126,127]" open[82,129|83,87|127,128]/ attr[135,136|138,142|137,138|142,143]" attr[144,153|155,179|154,155|179,180]" open[129,182|130,134|180,181]/ attr[188,189|191,195|190,191|195,196]" attr[197,206|208,224|207,208|224,225]" open[182,227|183,187|225,226]/ close[227,233|229,232] end=233
```

## parses: tree

```
Document[0,233]
  childNodes: Element[0,233] name="svg" name[1,4] content[40,227] startTag[0,40] endTag[227,233]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,82] name="path" selfClosing name[41,45] content[82,82] startTag[40,82]
      attributes[0]: Attribute[46,54] name="d" value="M0 0" name[46,47] value[49,53]
      attributes[1]: Attribute[55,80] name="transform" value="translate(1)," name[55,64] value[66,79]
    childNodes[1]: Element[82,129] name="path" selfClosing name[83,87] content[129,129] startTag[82,129]
      attributes[0]: Attribute[88,96] name="d" value="M0 0" name[88,89] value[91,95]
      attributes[1]: Attribute[97,127] name="transform" value="scale(1) rotate(0)" name[97,106] value[108,126]
    childNodes[2]: Element[129,182] name="path" selfClosing name[130,134] content[182,182] startTag[129,182]
      attributes[0]: Attribute[135,143] name="d" value="M0 0" name[135,136] value[138,142]
      attributes[1]: Attribute[144,180] name="transform" value="translate(600000 600000)" name[144,153] value[155,179]
    childNodes[3]: Element[182,227] name="path" selfClosing name[183,187] content[227,227] startTag[182,227]
      attributes[0]: Attribute[188,196] name="d" value="M0 0" name[188,189] value[191,195]
      attributes[1]: Attribute[197,225] name="transform" value="scale(3000 1000)" name[197,206] value[208,224]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0" transform="translate(1),"/><path d="M0 0" transform="scale(1) rotate(0)"/><path d="M0 0" transform="translate(600000 600000)"/><path d="M0 0" transform="scale(3000 1000)"/></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0" transform="translate(1),"/><path d="M0 0" transform="scale(1)"/><path d="M0 0" transform="translate(600000 600000)"/><path d="M0 0" transform="scale(3000 1000)"/></svg>
```
