## tokenizes: tokens

```
doctype[0,98|10,13|22,45|48,96|-1,-1] text[98,99] comment[99,112|103,109|99,103]<!-- text[112,113] attr[118,123|125,151|124,125|151,152]" open[113,153|114,117] text[153,163] close[163,169|165,168] text[169,170] end=170
```

## parses: tree

```
Document[0,170]
  childNodes[0]: Doctype[0,98] name="svg" publicId[22,45] systemId[48,96]
  childNodes[1]: Comment[99,112] value=" kept "
  childNodes[2]: Element[113,169] name="svg" name[114,117] content[153,163] startTag[113,153] endTag[163,169]
    attributes: Attribute[118,152] name="xmlns" value="http://www.w3.org/2000/svg" name[118,123] value[125,151]
    childNodes: Text[153,163] value="&&"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><!-- kept --><svg xmlns="http://www.w3.org/2000/svg">&amp;&#38;</svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd"><svg xmlns="http://www.w3.org/2000/svg">&amp;&amp;</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeXmlDoctype":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg">&amp;&amp;</svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- kept -->
<svg xmlns="http://www.w3.org/2000/svg">&amp;&#38;</svg>

```
