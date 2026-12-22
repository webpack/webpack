## tokenizes: tokens

```
doctype[0,31|10,13|-1,-1|22,29|-1,-1] attr[36,41|43,69|42,43|69,70]" attr[71,78|80,123|79,80|123,124]" open[31,125|32,35] open[125,135|126,134] text[135,143] close[143,154|145,153] open[154,163|155,161|161,162]/ close[163,169|165,168] end=169
```

## parses: tree

```
Document[0,169]
  childNodes[0]: Doctype[0,31] name="svg" systemId[22,29]
  childNodes[1]: Element[31,169] name="svg" name[32,35] content[125,163] startTag[31,125] endTag[163,169]
    attributes[0]: Attribute[36,70] name="xmlns" value="http://www.w3.org/2000/svg" name[36,41] value[43,69]
    attributes[1]: Attribute[71,124] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[71,78] value[80,123]
    childNodes[0]: Element[125,154] name="metadata" name[126,134] content[135,143] startTag[125,135] endTag[143,154]
      childNodes: Text[135,143] value="required"
    childNodes[1]: Element[154,163] name="e:view" selfClosing name[155,161] content[163,163] startTag[154,163]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://www.inkscape.org/namespaces/inkscape"
><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true,"removeSvgEditorData":true}: code

```
<!DOCTYPE svg SYSTEM "svg.dtd"><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>required</metadata><e:view/></svg>
```
