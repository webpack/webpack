## tokenizes: tokens

```
doctype[0,95|10,13|-1,-1|-1,-1|15,93] attr[100,105|107,133|106,107|133,134]" attr[135,142|144,187|143,144|187,188]" open[95,189|96,99] open[189,199|190,198] text[199,207] close[207,218|209,217] open[218,227|219,225|225,226]/ close[227,233|229,232] end=233
```

## parses: tree

```
Document[0,233]
  childNodes[0]: Doctype[0,95] name="svg"
  childNodes[1]: Element[95,233] name="svg" name[96,99] content[189,227] startTag[95,189] endTag[227,233]
    attributes[0]: Attribute[100,134] name="xmlns" value="http://www.w3.org/2000/svg" name[100,105] value[107,133]
    attributes[1]: Attribute[135,188] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[135,142] value[144,187]
    childNodes[0]: Element[189,218] name="metadata" name[190,198] content[199,207] startTag[189,199] endTag[207,218]
      childNodes: Text[199,207] value="required"
    childNodes[1]: Element[218,227] name="e:view" selfClosing name[219,225] content[227,227] startTag[218,227]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ELEMENT svg (metadata,e:view)><!ELEMENT metadata ANY><!ELEMENT e:view EMPTY>]><svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://www.inkscape.org/namespaces/inkscape"
><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg [<!ELEMENT svg (metadata,e:view)><!ELEMENT metadata ANY><!ELEMENT e:view EMPTY>]><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg [<!ELEMENT svg (metadata,e:view)><!ELEMENT metadata ANY><!ELEMENT e:view EMPTY>]><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true,"removeSvgEditorData":true}: code

```
<!DOCTYPE svg [<!ELEMENT svg (metadata,e:view)><!ELEMENT metadata ANY><!ELEMENT e:view EMPTY>]><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>required</metadata><e:view/></svg>
```
