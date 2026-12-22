## tokenizes: tokens

```
doctype[0,69|10,13|-1,-1|-1,-1|15,67] attr[74,79|81,107|80,81|107,108]" attr[109,116|118,161|117,118|161,162]" open[69,163|70,73] open[163,173|164,172] text[173,181] close[181,192|183,191] open[192,201|193,199|199,200]/ close[201,207|203,206] end=207
```

## parses: tree

```
Document[0,207]
  childNodes[0]: Doctype[0,69] name="svg"
  childNodes[1]: Element[69,207] name="svg" name[70,73] content[163,201] startTag[69,163] endTag[201,207]
    attributes[0]: Attribute[74,108] name="xmlns" value="http://www.w3.org/2000/svg" name[74,79] value[81,107]
    attributes[1]: Attribute[109,162] name="xmlns:e" value="http://www.inkscape.org/namespaces/inkscape" name[109,116] value[118,161]
    childNodes[0]: Element[163,192] name="metadata" name[164,172] content[173,181] startTag[163,173] endTag[181,192]
      childNodes: Text[173,181] value="required"
    childNodes[1]: Element[192,201] name="e:view" selfClosing name[193,199] content[201,201] startTag[192,201]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ENTITY % defaults SYSTEM "defaults.dtd">%defaults;]><svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:e="http://www.inkscape.org/namespaces/inkscape"
><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg [<!ENTITY % defaults SYSTEM "defaults.dtd">%defaults;]><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE svg [<!ENTITY % defaults SYSTEM "defaults.dtd">%defaults;]><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>required</metadata><e:view/></svg>
```

## prints {"mode":"minify","removeSvgMetadata":true,"removeSvgEditorData":true}: code

```
<!DOCTYPE svg [<!ENTITY % defaults SYSTEM "defaults.dtd">%defaults;]><svg xmlns="http://www.w3.org/2000/svg" xmlns:e="http://www.inkscape.org/namespaces/inkscape"><metadata>required</metadata><e:view/></svg>
```
