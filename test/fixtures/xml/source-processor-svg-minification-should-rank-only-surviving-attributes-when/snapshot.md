## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,91|48,49|91,92]" open[0,93|1,4] open[93,103|94,102] attr[106,107|109,110|108,109|110,111]" open[103,113|104,105|111,112]/ attr[116,117|119,120|118,119|120,121]" open[113,123|114,115|121,122]/ close[123,134|125,133] attr[142,143|145,146|144,145|146,147]" open[134,149|135,141|147,148]/ attr[152,153|155,156|154,155|156,157]" attr[158,165|167,173|166,167|173,174]" attr[175,176|178,179|177,178|179,180]" open[149,182|150,151|180,181]/ attr[185,186|188,189|187,188|189,190]" open[182,192|183,184|190,191]/ close[192,198|194,197] end=198
```

## parses: tree

```
Document[0,198]
  childNodes: Element[0,198] name="svg" name[1,4] content[93,192] startTag[0,93] endTag[192,198]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,92] name="xmlns:e" value="http://ns.adobe.com/AdobeIllustrator/10.0/" name[40,47] value[49,91]
    childNodes[0]: Element[93,134] name="metadata" name[94,102] content[103,123] startTag[93,103] endTag[123,134]
      childNodes[0]: Element[103,113] name="g" selfClosing name[104,105] content[113,113] startTag[103,113]
        attributes: Attribute[106,111] name="a" value="1" name[106,107] value[109,110]
      childNodes[1]: Element[113,123] name="g" selfClosing name[114,115] content[123,123] startTag[113,123]
        attributes: Attribute[116,121] name="a" value="1" name[116,117] value[119,120]
    childNodes[1]: Element[134,149] name="e:view" selfClosing name[135,141] content[149,149] startTag[134,149]
      attributes: Attribute[142,147] name="a" value="1" name[142,143] value[145,146]
    childNodes[2]: Element[149,182] name="g" selfClosing name[150,151] content[182,182] startTag[149,182]
      attributes[0]: Attribute[152,157] name="a" value="1" name[152,153] value[155,156]
      attributes[1]: Attribute[158,174] name="e:label" value="editor" name[158,165] value[167,173]
      attributes[2]: Attribute[175,180] name="z" value="1" name[175,176] value[178,179]
    childNodes[3]: Element[182,192] name="g" selfClosing name[183,184] content[192,192] startTag[182,192]
      attributes: Attribute[185,190] name="z" value="2" name[185,186] value[188,189]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://ns.adobe.com/AdobeIllustrator/10.0/"
><metadata><g a="1"/><g a="1"/></metadata><e:view a="1"/><g a="1" e:label="editor" z="1"/><g z="2"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://ns.adobe.com/AdobeIllustrator/10.0/"><metadata><g a="1"/><g a="1"/></metadata><e:view a="1"/><g a="1" e:label="editor" z="1"/><g z="2"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://ns.adobe.com/AdobeIllustrator/10.0/"><metadata><g a="1"/><g a="1"/></metadata><e:view a="1"/><g a="1" e:label="editor" z="1"/><g z="2"/></svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://ns.adobe.com/AdobeIllustrator/10.0/"><g z="1" a="1"/><g z="2"/></svg>
```
