## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] comment[29,43|33,40|29,33]<!-- attr[49,56|58,63|57,58|63,64]" open[43,65|44,48] open[65,72|66,71] text[72,79] close[79,87|81,86] close[87,94|89,93] text[94,95] open[95,101|96,100] open[101,104|102,103] text[104,108] close[108,112|110,111] open[112,116|113,115] open[116,120|117,119] text[120,123] close[123,128|125,127] open[128,132|129,131] text[132,135] close[135,140|137,139] close[140,145|142,144] close[145,152|147,151] text[152,153] close[153,160|155,159] text[160,161] end=161
```

## parses: tree

```
Document[0,161]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,161] name="html" name[17,21] content[22,161] startTag[16,22]
    childNodes[0]: Element[23,87] name="head" name[24,28] content[29,87] startTag[23,29]
      childNodes[0]: Comment[29,43] value=" inert "
      childNodes[1]: Element[43,65] name="meta" selfClosing name[44,48] content[65,65] startTag[43,65]
        attributes: Attribute[49,64] name="charset" value="utf-8" name[49,56] value[58,63]
      childNodes[2]: Element[65,87] name="title" name[66,71] content[72,79] startTag[65,72] endTag[79,87]
        childNodes: Text[72,79] value="Catalog"
    childNodes[1]: Text[94,95] value="\n"
    childNodes[2]: Element[95,161] name="body" name[96,100] content[101,161] startTag[95,101]
      childNodes[0]: Element[101,112] name="p" name[102,103] content[104,108] startTag[101,104] endTag[108,112]
        childNodes: Text[104,108] value="page"
      childNodes[1]: Element[112,145] name="ul" name[113,115] content[116,140] startTag[112,116] endTag[140,145]
        childNodes[0]: Element[116,128] name="li" name[117,119] content[120,123] startTag[116,120] endTag[123,128]
          childNodes: Text[120,123] value="one"
        childNodes[1]: Element[128,140] name="li" name[129,131] content[132,135] startTag[128,132] endTag[135,140]
          childNodes: Text[132,135] value="two"
      childNodes[2]: Text[152,161] value="\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
<head><!-- inert --><meta charset="utf-8" /><title>Catalog</title></head>
<body><p>page</p><ul><li>one</li><li>two</li></ul></body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>Catalog</title></head><body><p>page<ul><li>one<li>two</ul>

</body></html>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<!doctype html><meta charset=utf-8><title>Catalog</title><p>page<ul><li>one<li>two</ul>


```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<head><!-- inert --><meta charset="utf-8"><title>Catalog</title></head>
<body><p>page</p><ul><li>one</li><li>two</li></ul></body>
</html>

```
