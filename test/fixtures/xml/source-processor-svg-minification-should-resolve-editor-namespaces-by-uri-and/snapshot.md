## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,92|48,49|92,93]" attr[94,108|110,118|109,110|118,119]" attr[120,129|131,132|130,131|132,133]" attr[134,150|152,156|151,152|156,157]" open[0,158|1,4] open[158,166|159,165] open[166,169|167,168] text[169,181] close[181,185|183,184] close[185,194|187,193] attr[197,204|206,212|205,206|212,213]" attr[214,219|221,225|220,221|225,226]" open[194,227|195,196] attr[235,242|244,252|243,244|252,253]" open[227,254|228,234] text[254,258] close[258,267|260,266] close[267,271|269,270] attr[279,286|288,296|287,288|296,297]" attr[298,304|306,310|305,306|310,311]" open[271,313|272,278|311,312]/ open[313,323|314,322] text[323,327] close[327,338|329,337] close[338,344|340,343] end=344
```

## parses: tree

```
Document[0,344]
  childNodes: Element[0,344] name="svg" name[1,4] content[158,338] startTag[0,158] endTag[338,344]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,93] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[40,47] value[49,92]
    attributes[2]: Attribute[94,119] name="xmlns:inkscape" value="urn:data" name[94,108] value[110,118]
    attributes[3]: Attribute[120,133] name="e:version" value="1" name[120,129] value[131,132]
    attributes[4]: Attribute[134,157] name="inkscape:version" value="keep" name[134,150] value[152,156]
    childNodes[0]: Element[158,194] name="e:view" name[159,165] content[166,185] startTag[158,166] endTag[185,194]
      childNodes: Element[166,185] name="g" name[167,168] content[169,181] startTag[166,169] endTag[181,185]
        childNodes: Text[169,181] value="drop subtree"
    childNodes[1]: Element[194,271] name="g" name[195,196] content[227,267] startTag[194,227] endTag[267,271]
      attributes[0]: Attribute[197,213] name="e:label" value="editor" name[197,204] value[206,212]
      attributes[1]: Attribute[214,226] name="label" value="keep" name[214,219] value[221,225]
      childNodes: Element[227,267] name="e:view" name[228,234] content[254,258] startTag[227,254] endTag[258,267]
        attributes: Attribute[235,253] name="xmlns:e" value="urn:data" name[235,242] value[244,252]
        childNodes: Text[254,258] value="keep"
    childNodes[2]: Element[271,313] name="e:view" selfClosing name[272,278] content[313,313] startTag[271,313]
      attributes[0]: Attribute[279,297] name="xmlns:e" value="urn:data" name[279,286] value[288,296]
      attributes[1]: Attribute[298,311] name="e:flag" value="keep" name[298,304] value[306,310]
    childNodes[3]: Element[313,338] name="metadata" name[314,322] content[323,327] startTag[313,323] endTag[327,338]
      childNodes: Text[323,327] value="keep"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://www.inkscape.org/namespaces/inkscape"
  xmlns:inkscape="urn:data" e:version="1" inkscape:version="keep"
><e:view><g>drop subtree</g></e:view><g e:label="editor" label="keep"><e:view xmlns:e="urn:data">keep</e:view></g><e:view xmlns:e="urn:data" e:flag="keep"/><metadata>keep</metadata></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" xmlns:inkscape="urn:data" e:version="1" inkscape:version="keep"><e:view><g>drop subtree</g></e:view><g e:label="editor" label="keep"><e:view xmlns:e="urn:data">keep</e:view></g><e:view xmlns:e="urn:data" e:flag="keep"/><metadata>keep</metadata></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" xmlns:inkscape="urn:data" e:version="1" inkscape:version="keep"><e:view><g>drop subtree</g></e:view><g e:label="editor" label="keep"><e:view xmlns:e="urn:data">keep</e:view></g><e:view xmlns:e="urn:data" e:flag="keep"/><metadata>keep</metadata></svg>
```

## prints {"mode":"minify","removeSvgEditorData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" xmlns:inkscape="urn:data" inkscape:version="keep"><g label="keep"><e:view xmlns:e="urn:data">keep</e:view></g><e:view xmlns:e="urn:data" e:flag="keep"/><metadata>keep</metadata></svg>
```

## prints {"mode":"minify","removeSvgEditorData":false}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" xmlns:inkscape="urn:data" e:version="1" inkscape:version="keep"><e:view><g>drop subtree</g></e:view><g e:label="editor" label="keep"><e:view xmlns:e="urn:data">keep</e:view></g><e:view xmlns:e="urn:data" e:flag="keep"/><metadata>keep</metadata></svg>
```
