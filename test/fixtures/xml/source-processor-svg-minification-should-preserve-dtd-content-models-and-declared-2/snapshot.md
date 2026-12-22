## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,92|48,49|92,93]" open[0,94|1,4] open[94,104|95,103] text[104,112] close[112,123|114,122] open[123,132|124,130|130,131]/ close[132,138|134,137] end=138
```

## parses: tree

```
Document[0,138]
  childNodes: Element[0,138] name="svg" name[1,4] content[94,132] startTag[0,94] endTag[132,138]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,93] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[40,47] value[49,92]
    childNodes[0]: Element[94,123] name="metadata" name[95,103] content[104,112] startTag[94,104] endTag[112,123]
      childNodes: Text[104,112] value="required"
    childNodes[1]: Element[123,132] name="e:view" selfClosing name[124,130] content[132,132] startTag[123,132]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://www.inkscape.org/namespaces/inkscape"
><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true,"removeSvgEditorData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"/>
```
