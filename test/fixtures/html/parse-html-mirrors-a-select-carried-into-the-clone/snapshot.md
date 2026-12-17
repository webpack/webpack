## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] close[33,42|35,41] open[42,50|43,49] open[50,60|51,59] open[60,68|61,67] open[68,76|69,75] open[76,93|77,92] close[93,102|95,101] open[102,110|103,109] text[110,111] close[111,120|113,119] close[120,131|122,130] end=131
```

## parses: tree

```
Document[0,131]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,131] name="select" name[1,7] content[8,131] startTag[0,8]
        childNodes[0]: Element[8,42] name="button" name[9,15] content[16,33] startTag[8,16] endTag[33,42]
          childNodes: Element[16,33] name="selectedcontent" name[17,32] content[33,33] startTag[16,33]
            childNodes: Element[50,131] name="template" name[51,59] content[60,120] startTag[50,60] endTag[120,131]
              content: DocumentFragment[0,0]
                childNodes: Element[60,120] name="select" name[61,67] content[68,111] startTag[60,68] endTag[111,120]
                  childNodes[0]: Element[68,102] name="button" name[69,75] content[76,93] startTag[68,76] endTag[93,102]
                    childNodes: Element[76,93] name="selectedcontent" name[77,92] content[93,93] startTag[76,93]
                      childNodes: Text[110,111] value="n"
                  childNodes[1]: Element[102,111] name="option" name[103,109] content[110,111] startTag[102,110]
                    childNodes: Text[110,111] value="n"
        childNodes[1]: Element[42,131] name="option" name[43,49] content[50,131] startTag[42,50]
          childNodes: Element[50,131] name="template" name[51,59] content[60,120] startTag[50,60] endTag[120,131]
            content: DocumentFragment[0,0]
              childNodes: Element[60,120] name="select" name[61,67] content[68,111] startTag[60,68] endTag[111,120]
                childNodes[0]: Element[68,102] name="button" name[69,75] content[76,93] startTag[68,76] endTag[93,102]
                  childNodes: Element[76,93] name="selectedcontent" name[77,92] content[93,93] startTag[76,93]
                childNodes[1]: Element[102,111] name="option" name[103,109] content[110,111] startTag[102,110]
                  childNodes: Text[110,111] value="n"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[33,42]:end-tag-too-early warning[93,102]:end-tag-too-early warning[131,131]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select
  ><button><selectedcontent></selectedcontent></button
  ><option
    ><template
      ><select
        ><button><selectedcontent></selectedcontent></button
        ><option>n</option></select
      ></template
    ></option
  ></select
>
```

## prints {"mode":"minify"}: code

```
<select><button><selectedcontent></selectedcontent></button><option><template><select><button><selectedcontent></selectedcontent></button><option>n</select></template></select>
```

## prints {"mode":"copy"}: code

```
<select><button><selectedcontent></button><option><template><select><button><selectedcontent></button><option>n</select></template>
```
