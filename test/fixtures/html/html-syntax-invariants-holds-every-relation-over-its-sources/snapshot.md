## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,34|28,33] text[34,35] close[35,43|37,42] open[43,50|44,49] text[50,62] close[62,70|64,69] close[70,77|72,76] open[77,83|78,82] attr[86,91|93,97|92,93|97,98]" open[83,99|84,85] text[99,102] open[102,105|103,104] text[105,110] close[110,114|112,113] close[114,118|116,117] open[118,126|119,125] text[126,136] close[136,145|138,144] close[145,152|147,151] close[152,159|154,158] end=159
```

## parses: tree

```
Document[0,159]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,159] name="html" name[16,20] content[21,152] startTag[15,21] endTag[152,159]
    childNodes[0]: Element[21,70] name="head" name[22,26] content[27,70] startTag[21,27]
      childNodes[0]: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
        childNodes: Text[34,35] value="x"
      childNodes[1]: Element[43,70] name="style" name[44,49] content[50,62] startTag[43,50] endTag[62,70]
        childNodes: Text[50,62] value="a{color:red}"
    childNodes[1]: Element[77,159] name="body" name[78,82] content[83,159] startTag[77,83]
      childNodes[0]: Element[83,118] name="p" name[84,85] content[99,114] startTag[83,99] endTag[114,118]
        attributes: Attribute[86,98] name="class" value="a  b" name[86,91] value[93,97]
        childNodes[0]: Text[99,102] value="Hi "
        childNodes[1]: Element[102,114] name="b" name[103,104] content[105,110] startTag[102,105] endTag[110,114]
          childNodes: Text[105,110] value="there"
      childNodes[1]: Element[118,145] name="script" name[119,125] content[126,136] startTag[118,126] endTag[136,145]
        childNodes: Text[126,136] value="let x = 1;"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html
  ><head><title>x</title><style>a{color:red}</style></head
  ><body
    ><p class="a b">Hi <b>there</b></p
    ><script>let x = 1;</script></body
  ></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>x</title><style>a{color:red}</style></head><body><p class="a b">Hi <b>there</b></p><script>let x = 1;</script></body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html><head><title>x</title><style>a{color:red}</style></head><body><p class="a  b">Hi <b>there</b></p><script>let x = 1;</script></body></html>
```
