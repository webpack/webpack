## tokenizes: tokens

```
doctype[0,159|10,13|-1,-1|-1,-1|15,157] attr[164,173|175,176|174,175|176,177]" open[159,178|160,163] open[178,187|179,185|185,186]/ open[187,197|188,196] text[197,201] close[201,212|203,211] open[212,216|213,214|214,215]/ close[216,222|218,221] end=222
```

## parses: tree

```
Document[0,222]
  childNodes[0]: Doctype[0,159] name="svg"
  childNodes[1]: Element[159,222] name="svg" name[160,163] content[178,216] startTag[159,178] endTag[216,222]
    attributes[0]: Attribute[164,177] name="e:version" value="1" name[164,173] value[175,176]
    attributes[1]: Attribute[-1,-1] name="xmlns" value="http://www.w3.org/2000/svg"
    attributes[2]: Attribute[-1,-1] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape"
    childNodes[0]: Element[178,187] name="e:view" selfClosing name[179,185] content[187,187] startTag[178,187]
    childNodes[1]: Element[187,212] name="metadata" name[188,196] content[197,201] startTag[187,197] endTag[201,212]
      childNodes: Text[197,201] value="data"
    childNodes[2]: Element[212,216] name="g" selfClosing name[213,214] content[216,216] startTag[212,216]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ENTITY editor "http://www.inkscape.org/namespaces/inkscape"><!ATTLIST svg xmlns CDATA "http://www.w3.org/2000/svg" xmlns:e CDATA "&editor;">]><svg e:version="1"><e:view/><metadata>data</metadata><g/></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true,"removeSvgEditorData":true}: code

```
<!DOCTYPE svg [<!ENTITY editor "http://www.inkscape.org/namespaces/inkscape"><!ATTLIST svg xmlns CDATA "http://www.w3.org/2000/svg" xmlns:e CDATA "&editor;">]><svg><g/></svg>
```
