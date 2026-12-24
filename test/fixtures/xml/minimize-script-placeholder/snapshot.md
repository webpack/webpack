## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,48|41,47] text[48,83] close[83,92|85,91] close[92,98|94,97] text[98,99] end=99
```

## parses: tree

```
Document[0,99]
  childNodes: Element[0,98] name="svg" name[1,4] content[40,92] startTag[0,40] endTag[92,98]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes: Element[40,92] name="script" name[41,47] content[48,83] startTag[40,48] endTag[83,92]
      childNodes: Text[48,83] value="/* __WEBPACK_HTML_INLINE__ */ a( );"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><script>/* __WEBPACK_HTML_INLINE__ */ a( );</script></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><script>/* __WEBPACK_HTML_INLINE__ */ a( );</script></svg>

```

## prints {"print":"xmlMinify","renderEmbeddedSource":{"name":"answers","options":{"javascript":"answered"}}}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><script>answered</script></svg>
```
