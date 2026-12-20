## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] close[33,42|35,41] open[42,50|43,49] text[50,51] open[51,68|52,67] end=68
```

## parses: tree

```
Document[0,68]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,68] name="select" name[1,7] content[8,68] startTag[0,8]
        childNodes[0]: Element[8,42] name="button" name[9,15] content[16,33] startTag[8,16] endTag[33,42]
          childNodes: Element[16,33] name="selectedcontent" name[17,32] content[33,33] startTag[16,33]
            childNodes[0]: Text[50,51] value="x"
            childNodes[1]: Element[51,68] name="selectedcontent" name[52,67] content[68,68] startTag[51,68]
        childNodes[1]: Element[42,68] name="option" name[43,49] content[50,68] startTag[42,50]
          childNodes[0]: Text[50,51] value="x"
          childNodes[1]: Element[51,68] name="selectedcontent" name[52,67] content[68,68] startTag[51,68]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[33,42]:end-tag-too-early warning[68,68]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select
  ><button><selectedcontent></selectedcontent></button
  ><option>x<selectedcontent></selectedcontent></option></select
>
```

## prints {"mode":"minify"}: code

```
<select><button><selectedcontent></selectedcontent></button><option>x<selectedcontent></selectedcontent></select>
```

## prints {"mode":"copy"}: code

```
<select><button><selectedcontent></button><option>x<selectedcontent>
```
