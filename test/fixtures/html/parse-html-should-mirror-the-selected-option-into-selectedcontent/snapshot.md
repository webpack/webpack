## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] close[33,42|35,41] open[42,50|43,49] attr[56,58|59,60] open[50,61|51,55] text[61,62] close[62,69|64,68] end=69
```

## parses: tree

```
Document[0,69]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,69] name="select" name[1,7] content[8,69] startTag[0,8]
        childNodes[0]: Element[8,42] name="button" name[9,15] content[16,33] startTag[8,16] endTag[33,42]
          childNodes: Element[16,33] name="selectedcontent" name[17,32] content[33,33] startTag[16,33]
            childNodes: Element[50,69] name="span" name[51,55] content[61,62] startTag[50,61] endTag[62,69]
              attributes: Attribute[-1,-1] name="id" value="x"
              childNodes: Text[61,62] value="Y"
        childNodes[1]: Element[42,69] name="option" name[43,49] content[50,69] startTag[42,50]
          childNodes: Element[50,69] name="span" name[51,55] content[61,62] startTag[50,61] endTag[62,69]
            attributes: Attribute[56,60] name="id" value="x" name[56,58] value[59,60]
            childNodes: Text[61,62] value="Y"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[33,42]:end-tag-too-early warning[69,69]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select
  ><button><selectedcontent></selectedcontent></button
  ><option><span id="x">Y</span></option></select
>
```

## prints {"mode":"minify"}: code

```
<select><button><selectedcontent></selectedcontent></button><option><span id=x>Y</span></select>
```

## prints {"mode":"copy"}: code

```
<select><button><selectedcontent></button><option><span id=x>Y</span>
```
