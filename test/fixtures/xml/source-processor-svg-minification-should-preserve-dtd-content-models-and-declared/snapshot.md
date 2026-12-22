## tokenizes: tokens

```
doctype[0,57|10,13|-1,-1|-1,-1|15,55] attr[62,67|69,95|68,69|95,96]" attr[97,104|106,149|105,106|149,150]" open[57,151|58,61] attr[154,161|163,167|162,163|167,168]" attr[169,177|179,183|178,179|183,184]" open[151,186|152,153|184,185]/ close[186,192|188,191] end=192
```

## parses: tree

```
Document[0,192]
  childNodes[0]: Doctype[0,57] name="svg"
  childNodes[1]: Element[57,192] name="svg" name[58,61] content[151,186] startTag[57,151] endTag[186,192]
    attributes[0]: Attribute[62,96] name="xmlns" value="http://www.w3.org/2000/svg" name[62,67] value[69,95]
    attributes[1]: Attribute[97,150] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[97,104] value[106,149]
    childNodes: Element[151,186] name="g" selfClosing name[152,153] content[186,186] startTag[151,186]
      attributes[0]: Attribute[154,168] name="e:label" value="kept" name[154,161] value[163,167]
      attributes[1]: Attribute[169,184] name="e:unused" value="drop" name[169,177] value[179,183]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ATTLIST g e:label CDATA #FIXED "kept">]><svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://www.inkscape.org/namespaces/inkscape"
><g e:label="kept" e:unused="drop"/></svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg [<!ATTLIST g e:label CDATA #FIXED "kept">]><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><g e:label="kept" e:unused="drop"/></svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg [<!ATTLIST g e:label CDATA #FIXED "kept">]><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><g e:label="kept" e:unused="drop"/></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true,"removeSvgEditorData":true}: code

```
<!DOCTYPE svg [<!ATTLIST g e:label CDATA #FIXED "kept">]><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><g e:label="kept"/></svg>
```
