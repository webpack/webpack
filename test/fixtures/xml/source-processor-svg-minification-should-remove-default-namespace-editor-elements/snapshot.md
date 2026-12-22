## tokenizes: tokens

```
attr[7,14|16,42|15,16|42,43]" open[0,44|1,6] attr[50,55|57,107|56,57|107,108]" open[44,109|45,49] open[109,118|110,116|116,117]/ close[118,125|120,124] open[125,138|126,136|136,137]/ open[138,147|139,145|145,146]/ close[147,155|149,154] end=155
```

## parses: tree

```
Document[0,155]
  childNodes: Element[0,155] name="s:svg" name[1,6] content[44,147] startTag[0,44] endTag[147,155]
    attributes: Attribute[7,43] name="xmlns:s" value="http://www.w3.org/2000/svg" name[7,14] value[16,42]
    childNodes[0]: Element[44,125] name="view" name[45,49] content[109,118] startTag[44,109] endTag[118,125]
      attributes: Attribute[50,108] name="xmlns" value="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" name[50,55] value[57,107]
      childNodes: Element[109,118] name="s:path" selfClosing name[110,116] content[118,118] startTag[109,118]
    childNodes[1]: Element[125,138] name="s:metadata" selfClosing name[126,136] content[138,138] startTag[125,138]
    childNodes[2]: Element[138,147] name="s:path" selfClosing name[139,145] content[147,147] startTag[138,147]
```

## prints {"mode":"beautify"}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg"><view xmlns="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd"><s:path/></view><s:metadata/><s:path/></s:svg>
```

## prints {"mode":"minify","removeSvgMetadata":true,"removeSvgEditorData":true}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg"><s:path/></s:svg>
```
