## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,92|48,49|92,93]" open[0,94|1,4] open[94,102|95,101] open[102,105|103,104] attr[111,113|115,116|114,115|116,117]" open[105,119|106,110|117,118]/ close[119,123|121,122] close[123,132|125,131] attr[142,148|150,156|149,150|156,157]" open[132,158|133,141] text[158,162] close[162,173|164,172] open[173,181|174,180] text[181,185] close[185,194|187,193] attr[199,203|205,207|204,205|207,208]" open[194,210|195,198|208,209]/ close[210,216|212,215] end=216
```

## parses: tree

```
Document[0,216]
  childNodes: Element[0,216] name="svg" name[1,4] content[94,210] startTag[0,94] endTag[210,216]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,93] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[40,47] value[49,92]
    childNodes[0]: Element[94,132] name="e:view" name[95,101] content[102,123] startTag[94,102] endTag[123,132]
      childNodes: Element[102,123] name="g" name[103,104] content[105,119] startTag[102,105] endTag[119,123]
        childNodes: Element[105,119] name="path" selfClosing name[106,110] content[119,119] startTag[105,119]
          attributes: Attribute[111,117] name="id" value="p" name[111,113] value[115,116]
    childNodes[1]: Element[132,173] name="metadata" name[133,141] content[158,162] startTag[132,158] endTag[162,173]
      attributes: Attribute[142,157] name="xml:id" value="record" name[142,148] value[150,156]
      childNodes: Text[158,162] value="keep"
    childNodes[2]: Element[173,194] name="e:view" name[174,180] content[181,185] startTag[173,181] endTag[185,194]
      childNodes: Text[181,185] value="drop"
    childNodes[3]: Element[194,210] name="use" selfClosing name[195,198] content[210,210] startTag[194,210]
      attributes: Attribute[199,208] name="href" value="#p" name[199,203] value[205,207]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://www.inkscape.org/namespaces/inkscape"
><e:view><g><path id="p"/></g></e:view><metadata xml:id="record">keep</metadata><e:view>drop</e:view><use href="#p"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><e:view><g><path id="p"/></g></e:view><metadata xml:id="record">keep</metadata><e:view>drop</e:view><use href="#p"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><e:view><g><path id="p"/></g></e:view><metadata xml:id="record">keep</metadata><e:view>drop</e:view><use href="#p"/></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true,"removeSvgEditorData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><e:view><g><path id="p"/></g></e:view><metadata xml:id="record">keep</metadata><use href="#p"/></svg>
```
