## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,92|48,49|92,93]" attr[94,103|105,106|104,105|106,107]" open[0,108|1,4] open[108,118|109,117] text[118,124] close[124,135|126,134] open[135,144|136,142|142,143]/ open[144,151|145,149|149,150]/ close[151,157|153,156] end=157
```

## parses: tree

```
Document[0,157]
  childNodes: Element[0,157] name="svg" name[1,4] content[108,151] startTag[0,108] endTag[151,157]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,93] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[40,47] value[49,92]
    attributes[2]: Attribute[94,107] name="e:version" value="1" name[94,103] value[105,106]
    childNodes[0]: Element[108,135] name="metadata" name[109,117] content[118,124] startTag[108,118] endTag[124,135]
      childNodes: Text[118,124] value="editor"
    childNodes[1]: Element[135,144] name="e:view" selfClosing name[136,142] content[144,144] startTag[135,144]
    childNodes[2]: Element[144,151] name="path" selfClosing name[145,149] content[151,151] startTag[144,151]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://www.inkscape.org/namespaces/inkscape" e:version="1"
><metadata>editor</metadata><e:view/><path/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" e:version="1"><metadata>editor</metadata><e:view/><path/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" e:version="1"><metadata>editor</metadata><e:view/><path/></svg>
```

## prints {"removeMetadata":false,"removeEditorData":false,"print":"xmlMinify","minimizer":{"asset":"image.svg"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" e:version="1"><metadata>editor</metadata><e:view/><path/></svg>
```

## prints {"removeMetadata":false,"removeEditorData":true,"print":"xmlMinify","minimizer":{"asset":"image.svg"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>editor</metadata><path/></svg>
```

## prints {"removeMetadata":true,"removeEditorData":false,"print":"xmlMinify","minimizer":{"asset":"image.svg"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape" e:version="1"><e:view/><path/></svg>
```

## prints {"removeMetadata":true,"removeEditorData":true,"print":"xmlMinify","minimizer":{"asset":"image.svg"}}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><path/></svg>
```
