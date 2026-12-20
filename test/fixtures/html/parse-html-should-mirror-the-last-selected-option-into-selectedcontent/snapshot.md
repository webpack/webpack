## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] open[16,33|17,32] close[33,42|35,41] open[42,50|43,49] text[50,51] attr[59,67|-1,-1] open[51,68|52,58] text[68,69] end=69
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
            childNodes: Text[68,69] value="B"
        childNodes[1]: Element[42,51] name="option" name[43,49] content[50,51] startTag[42,50]
          childNodes: Text[50,51] value="A"
        childNodes[2]: Element[51,69] name="option" name[52,58] content[68,69] startTag[51,68]
          attributes: Attribute[59,67] name="selected" name[59,67]
          childNodes: Text[68,69] value="B"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[33,42]:end-tag-too-early warning[69,69]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select
  ><button><selectedcontent></selectedcontent></button
  ><option>A</option
  ><option selected>B</option></select
>
```

## prints {"mode":"minify"}: code

```
<select><button><selectedcontent></selectedcontent></button><option>A<option selected>B</select>
```

## prints {"mode":"copy"}: code

```
<select><button><selectedcontent></button><option>A<option selected>B
```
