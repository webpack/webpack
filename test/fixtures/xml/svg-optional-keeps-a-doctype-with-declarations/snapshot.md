## tokenizes: tokens

```
doctype[0,39|10,13|-1,-1|-1,-1|15,37] text[39,40] attr[45,50|52,78|51,52|78,79]" open[40,80|41,44] text[80,86] close[86,92|88,91] text[92,93] end=93
```

## parses: tree

```
Document[0,93]
  childNodes[0]: Doctype[0,39] name="svg"
  childNodes[1]: Element[40,92] name="svg" name[41,44] content[80,86] startTag[40,80] endTag[86,92]
    attributes: Attribute[45,79] name="xmlns" value="http://www.w3.org/2000/svg" name[45,50] value[52,78]
    childNodes: Text[80,86] value="value"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ENTITY name "value">]><svg xmlns="http://www.w3.org/2000/svg">&name;</svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg [<!ENTITY name "value">]><svg xmlns="http://www.w3.org/2000/svg">value</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"removeXmlDoctype":true}: code

```
<!DOCTYPE svg [<!ENTITY name "value">]><svg xmlns="http://www.w3.org/2000/svg">value</svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg [<!ENTITY name "value">]>
<svg xmlns="http://www.w3.org/2000/svg">&name;</svg>

```
