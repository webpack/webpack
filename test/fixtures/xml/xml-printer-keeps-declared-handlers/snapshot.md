## tokenizes: tokens

```
doctype[0,55|10,13|-1,-1|-1,-1|15,53] text[55,56] attr[61,66|68,94|67,68|94,95]" open[56,96|57,60] attr[102,109|111,125|110,111|125,126]" attr[127,138|140,153|139,140|153,154]" open[96,156|97,101|154,155]/ close[156,162|158,161] text[162,163] end=163
```

## parses: tree

```
Document[0,163]
  childNodes[0]: Doctype[0,55] name="svg"
  childNodes[1]: Element[56,162] name="svg" name[57,60] content[96,156] startTag[56,96] endTag[156,162]
    attributes: Attribute[61,95] name="xmlns" value="http://www.w3.org/2000/svg" name[61,66] value[68,94]
    childNodes: Element[96,156] name="rect" selfClosing name[97,101] content[156,156] startTag[96,156]
      attributes[0]: Attribute[102,126] name="onclick" value=" declared ( ) " name[102,109] value[111,125]
      attributes[1]: Attribute[127,154] name="onmouseover" value=" offered ( ) " name[127,138] value[140,153]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ATTLIST rect onclick CDATA #IMPLIED>]><svg xmlns="http://www.w3.org/2000/svg"><rect onclick=" declared ( ) " onmouseover=" offered ( ) "/></svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg [<!ATTLIST rect onclick CDATA #IMPLIED>]>
<svg xmlns="http://www.w3.org/2000/svg"><rect onclick=" declared ( ) " onmouseover=" offered ( ) "/></svg>

```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:" offered ( ) "
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"renderEmbeddedSource":{"name":"answers","options":{"javascript":"JS"}}}: code

```
<!DOCTYPE svg [<!ATTLIST rect onclick CDATA #IMPLIED>]><svg xmlns="http://www.w3.org/2000/svg"><rect onclick=" declared ( ) " onmouseover="JS"/></svg>
```
