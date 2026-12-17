## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] open[39,46|40,45] text[46,47] close[47,55|49,54] close[55,62|57,61] text[62,63] open[63,69|64,68] text[69,70] attr[75,80|82,90|81,82|90,91]" open[70,92|71,74] text[92,110] close[110,116|112,115] text[116,117] attr[120,124|126,128|125,126|128,129]" attr[130,134|136,141|135,136|141,142]" open[117,143|118,119] text[143,171] close[171,175|173,174] text[175,176] attr[181,187|189,199|188,189|199,200]" attr[201,204|206,241|205,206|241,242]" open[176,243|177,180] text[243,244] close[244,251|246,250] text[251,252] close[252,259|254,258] text[259,260] end=260
```

## parses: tree

```
Document[0,260]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,260] name="html" name[17,21] content[32,260] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,55] name="head" name[34,38] content[39,55] startTag[33,39]
      childNodes: Element[39,55] name="title" name[40,45] content[46,47] startTag[39,46] endTag[47,55]
        childNodes: Text[46,47] value="t"
    childNodes[1]: Text[62,63] value="\n"
    childNodes[2]: Element[63,260] name="body" name[64,68] content[69,260] startTag[63,69]
      childNodes[0]: Text[69,70] value="\n"
      childNodes[1]: Element[70,116] name="div" name[71,74] content[92,110] startTag[70,92] endTag[110,116]
        attributes: Attribute[75,91] name="class" value="zz aa mm" name[75,80] value[82,90]
        childNodes: Text[92,110] value="a set, so it sorts"
      childNodes[2]: Text[116,117] value="\n"
      childNodes[3]: Element[117,175] name="a" name[118,119] content[143,171] startTag[117,143] endTag[171,175]
        attributes[0]: Attribute[120,129] name="href" value="/x" name[120,124] value[126,128]
        attributes[1]: Attribute[130,142] name="ping" value="/z /a" name[130,134] value[136,141]
        childNodes: Text[143,171] value="ping keeps its request order"
      childNodes[4]: Text[175,176] value="\n"
      childNodes[5]: Element[176,243] name="img" selfClosing name[177,180] content[243,243] startTag[176,243]
        attributes[0]: Attribute[181,200] name="srcset" value="a.png   1x" name[181,187] value[189,199]
        attributes[1]: Attribute[201,242] name="alt" value="a list this switch does not reorder" name[201,204] value[206,241]
      childNodes[6]: Text[243,260] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head><title>t</title></head>
<body>
<div class="zz aa mm">a set, so it sorts</div>
<a href="/x" ping="/z /a">ping keeps its request order</a>
<img srcset="a.png 1x" alt="a list this switch does not reorder" />
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><title>t</title></head><body>
<div class="zz aa mm">a set, so it sorts</div>
<a href=/x ping="/z /a">ping keeps its request order</a>
<img srcset="a.png 1x" alt="a list this switch does not reorder">


</body></html>
```

## prints {"mode":"minify","transforms":{"normalizeListAttributes":false},"sortTokenLists":true}: code

```
<!doctype html><html lang=en><head><title>t</title></head><body>
<div class="aa mm zz">a set, so it sorts</div>
<a href=/x ping="/z /a">ping keeps its request order</a>
<img srcset="a.png   1x" alt="a list this switch does not reorder">


</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html lang="en">
<head><title>t</title></head>
<body>
<div class="zz aa mm">a set, so it sorts</div>
<a href="/x" ping="/z /a">ping keeps its request order</a>
<img srcset="a.png   1x" alt="a list this switch does not reorder">
</body>
</html>

```
