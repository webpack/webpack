## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,77|50,51|77,78]" attr[79,90|92,120|91,92|120,121]" attr[122,129|131,142|130,131|142,143]" attr[144,151|153,156|152,153|156,157]" open[0,158|1,4] text[158,161] open[161,169|162,168] text[169,228] close[228,237|230,236] text[237,240] open[240,252|241,251] text[252,325] close[325,338|327,337] text[338,341] open[341,355|342,354] text[355,430] close[430,445|432,444] text[445,446] close[446,452|448,451] text[452,453] end=453
```

## parses: tree

```
Document[0,453]
  childNodes: Element[0,452] name="svg" name[1,4] content[158,446] startTag[0,158] endTag[446,452]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:svg" value="http://www.w3.org/2000/svg" name[40,49] value[51,77]
    attributes[2]: Attribute[79,121] name="xmlns:xhtml" value="http://www.w3.org/1999/xhtml" name[79,90] value[92,120]
    attributes[3]: Attribute[122,143] name="viewBox" value="0 0 100 100" name[122,129] value[131,142]
    attributes[4]: Attribute[144,157] name="version" value="1.1" name[144,151] value[153,156]
    childNodes[0]: Text[158,161] value="\n  "
    childNodes[1]: Element[161,237] name="script" name[162,168] content[169,228] startTag[161,169] endTag[228,237]
      childNodes: Text[169,228] value="\n    alert('This alert is from the default namespace.');\n  "
    childNodes[2]: Text[237,240] value="\n  "
    childNodes[3]: Element[240,338] name="svg:script" name[241,251] content[252,325] startTag[240,252] endTag[325,338]
      childNodes: Text[252,325] value="\n    alert('This alert is from the explicit/prefixed SVG namespace.');\n  "
    childNodes[4]: Text[338,341] value="\n  "
    childNodes[5]: Element[341,445] name="xhtml:script" name[342,354] content[355,430] startTag[341,355] endTag[430,445]
      childNodes: Text[355,430] value="\n    alert('This alert is from the explicit/prefixed XHTML namespace.');\n  "
    childNodes[6]: Text[445,446] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg"
  xmlns:xhtml="http://www.w3.org/1999/xhtml" viewBox="0 0 100 100" version="1.1"
>
  <script>
    alert('This alert is from the default namespace.');
  </script>
  <svg:script>
    alert('This alert is from the explicit/prefixed SVG namespace.');
  </svg:script>
  <xhtml:script>
    alert('This alert is from the explicit/prefixed XHTML namespace.');
  </xhtml:script>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true}: code

```
<svg version="1.1" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml"><script>
    alert('This alert is from the default namespace.');
  </script><svg:script>
    alert('This alert is from the explicit/prefixed SVG namespace.');
  </svg:script><xhtml:script>
    alert('This alert is from the explicit/prefixed XHTML namespace.');
  </xhtml:script></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml" viewBox="0 0 100 100" version="1.1">
  <script>
    alert('This alert is from the default namespace.');
  </script>
  <svg:script>
    alert('This alert is from the explicit/prefixed SVG namespace.');
  </svg:script>
  <xhtml:script>
    alert('This alert is from the explicit/prefixed XHTML namespace.');
  </xhtml:script>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" xmlns:xhtml="http://www.w3.org/1999/xhtml" viewBox="0 0 100 100" version="1.1">
  <script>
    alert('This alert is from the default namespace.');
  </script>
  <svg:script>
    alert('This alert is from the explicit/prefixed SVG namespace.');
  </svg:script>
  <xhtml:script>
    alert('This alert is from the explicit/prefixed XHTML namespace.');
  </xhtml:script>
</svg>

```
