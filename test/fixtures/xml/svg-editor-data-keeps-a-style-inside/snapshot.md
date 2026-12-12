## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,54|56,99|55,56|99,100]" open[0,101|1,4] open[101,116|102,115] open[116,123|117,122] text[123,137] close[137,145|139,144] close[145,161|147,160] open[161,178|162,176|176,177]/ attr[184,189|191,192|190,191|192,193]" attr[194,200|202,203|201,202|203,204]" open[178,206|179,183|204,205]/ close[206,212|208,211] text[212,213] end=213
```

## parses: tree

```
Document[0,213]
  childNodes: Element[0,212] name="svg" name[1,4] content[101,206] startTag[0,101] endTag[206,212]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,100] name="xmlns:inkscape" value="http://www.inkscape.org/namespaces/inkscape" name[40,54] value[56,99]
    childNodes[0]: Element[101,161] name="inkscape:data" name[102,115] content[116,145] startTag[101,116] endTag[145,161]
      childNodes: Element[116,145] name="style" name[117,122] content[123,137] startTag[116,123] endTag[137,145]
        childNodes: Text[123,137] value="rect{fill:red}"
    childNodes[1]: Element[161,178] name="inkscape:other" selfClosing name[162,176] content[178,178] startTag[161,178]
    childNodes[2]: Element[178,206] name="rect" selfClosing name[179,183] content[206,206] startTag[178,206]
      attributes[0]: Attribute[184,193] name="width" value="1" name[184,189] value[191,192]
      attributes[1]: Attribute[194,204] name="height" value="1" name[194,200] value[202,203]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"
><inkscape:data><style>rect{fill:red}</style></inkscape:data><inkscape:other/><rect width="1" height="1"/></svg>
```

## prints {"mode":"minify","removeSvgEditorData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"><inkscape:data><style>rect{fill:red}</style></inkscape:data><rect width="1" height="1"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"><inkscape:data><style>rect{fill:red}</style></inkscape:data><inkscape:other/><rect width="1" height="1"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape"><inkscape:data><style>rect{fill:red}</style></inkscape:data><inkscape:other/><rect width="1" height="1"/></svg>

```
