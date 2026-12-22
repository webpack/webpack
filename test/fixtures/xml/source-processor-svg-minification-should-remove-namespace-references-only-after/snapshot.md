## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,92|48,49|92,93]" attr[94,104|106,118|105,106|118,119]" open[0,120|1,4] open[120,130|121,129] open[130,144|131,142|142,143]/ close[144,155|146,154] open[155,164|156,162|162,163]/ attr[167,174|176,186|175,176|186,187]" open[164,189|165,166|187,188]/ close[189,195|191,194] end=195
```

## parses: tree

```
Document[0,195]
  childNodes: Element[0,195] name="svg" name[1,4] content[120,189] startTag[0,120] endTag[189,195]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,93] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[40,47] value[49,92]
    attributes[2]: Attribute[94,119] name="xmlns:data" value="urn:optional" name[94,104] value[106,118]
    childNodes[0]: Element[120,155] name="metadata" name[121,129] content[130,144] startTag[120,130] endTag[144,155]
      childNodes: Element[130,144] name="data:record" selfClosing name[131,142] content[144,144] startTag[130,144]
    childNodes[1]: Element[155,164] name="e:view" selfClosing name[156,162] content[164,164] startTag[155,164]
    childNodes[2]: Element[164,189] name="g" selfClosing name[165,166] content[189,189] startTag[164,189]
      attributes: Attribute[167,187] name="e:label" value="data:Thing" name[167,174] value[176,186]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://www.inkscape.org/namespaces/inkscape"
  xmlns:data="urn:optional"
><metadata><data:record/></metadata><e:view/><g e:label="data:Thing"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" xmlns:data="urn:optional"><metadata><data:record/></metadata><e:view/><g e:label="data:Thing"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" xmlns:data="urn:optional"><metadata><data:record/></metadata><e:view/><g e:label="data:Thing"/></svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeUnusedSvgNamespaces":true,"removeSvgMetadata":true,"removeSvgEditorData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g/></svg>
```
