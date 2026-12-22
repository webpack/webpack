## tokenizes: tokens

```
length 351527, sha256 6e5793d8e609d312
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,43|41,42] open[43,46|44,45] open[46,49|47,48] open[49,52|50,51] open[52,55|53,54] open[55,58|56,57] open[58,61|59,60] open[61,64|62,63] open[64,67|
…
044] close[42045,42049|42047,42048] close[42049,42053|42051,42052] close[42053,42057|42055,42056] close[42057,42061|42059,42060] close[42061,42065|42063,42064] close[42065,42071|42067,42070] end=42071
```

## parses: tree

```
length 36758455, sha256 e8a38c12a9f94f59
Document[0,42071]
  childNodes: Element[0,42071] name="svg" name[1,4] content[40,42065] startTag[0,40] endTag[42065,42071]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/sv
…
                                                                                                                                                              childNodes: Text[18050,18054] value="data"
```

## prints {"mode":"beautify"}: code

```
length 42071, sha256 b7acc2f1b946fbb0
<svg xmlns="http://www.w3.org/2000/svg"><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><
…
g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true,"removeSvgEditorData":true}: code

```
length 42043, sha256 a214f3156dc26fb9
<svg xmlns="http://www.w3.org/2000/svg"><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><g><
…
g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></g></svg>
```
