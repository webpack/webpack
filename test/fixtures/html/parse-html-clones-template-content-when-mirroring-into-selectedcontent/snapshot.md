## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] close[33,42|35,41] open[42,50|43,49] open[50,60|51,59] open[60,63|61,62] text[63,64] close[64,68|66,67] close[68,79|70,78] end=79
```

## parses: tree

```
Document[0,79]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,79] name="select" name[1,7] content[8,79] startTag[0,8]
        childNodes[0]: Element[8,42] name="button" name[9,15] content[16,33] startTag[8,16] endTag[33,42]
          childNodes: Element[16,33] name="selectedcontent" name[17,32] content[33,33] startTag[16,33]
            childNodes: Element[50,79] name="template" name[51,59] content[60,68] startTag[50,60] endTag[68,79]
              content: DocumentFragment[0,0]
                childNodes: Element[60,68] name="p" name[61,62] content[63,64] startTag[60,63] endTag[64,68]
                  childNodes: Text[63,64] value="x"
        childNodes[1]: Element[42,79] name="option" name[43,49] content[50,79] startTag[42,50]
          childNodes: Element[50,79] name="template" name[51,59] content[60,68] startTag[50,60] endTag[68,79]
            content: DocumentFragment[0,0]
              childNodes: Element[60,68] name="p" name[61,62] content[63,64] startTag[60,63] endTag[64,68]
                childNodes: Text[63,64] value="x"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[33,42]:end-tag-too-early warning[79,79]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select
  ><button><selectedcontent></selectedcontent></button
  ><option><template><p>x</p></template></option></select
>
```

## prints {"mode":"minify"}: code

```
<select><button><selectedcontent></selectedcontent></button><option><template><p>x</template></select>
```

## prints {"mode":"copy"}: code

```
<select><button><selectedcontent></button><option><template><p>x</p></template>
```
