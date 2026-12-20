## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] open[22,28|23,27] attr[34,41|43,48|42,43|48,49]" open[28,50|29,33] open[50,57|51,56] text[57,61] close[61,69|63,68] close[69,76|71,75] open[76,82|77,81] attr[88,90|92,96|91,92|96,97]" open[82,98|83,87] attr[101,107|109,112|108,109|112,113]" open[98,114|99,100] text[114,124] close[124,128|126,127] open[128,132|129,131] open[132,136|133,135] text[136,138] close[138,143|140,142] open[143,147|144,146] text[147,148] close[148,153|150,152] close[153,158|155,157] close[158,165|160,164] close[165,172|167,171] close[172,179|174,178] text[179,180] end=180
```

## parses: tree

```
Document[0,180]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,180] name="html" name[17,21] content[22,180] startTag[16,22]
    childNodes[0]: Element[22,69] name="head" name[23,27] content[28,69] startTag[22,28]
      childNodes[0]: Element[28,50] name="meta" selfClosing name[29,33] content[50,50] startTag[28,50]
        attributes: Attribute[34,49] name="charset" value="utf-8" name[34,41] value[43,48]
      childNodes[1]: Element[50,69] name="title" name[51,56] content[57,61] startTag[50,57] endTag[61,69]
        childNodes: Text[57,61] value="g488"
    childNodes[1]: Element[76,180] name="body" name[77,81] content[82,180] startTag[76,82]
      childNodes[0]: Element[82,165] name="main" name[83,87] content[98,158] startTag[82,98] endTag[158,165]
        attributes: Attribute[88,97] name="id" value="m488" name[88,90] value[92,96]
        childNodes[0]: Element[98,128] name="p" name[99,100] content[114,124] startTag[98,114] endTag[124,128]
          attributes: Attribute[101,113] name="data-i" value="488" name[101,107] value[109,112]
          childNodes: Text[114,124] value="A&B 12"
        childNodes[1]: Element[128,158] name="ul" name[129,131] content[132,153] startTag[128,132] endTag[153,158]
          childNodes[0]: Element[132,143] name="li" name[133,135] content[136,138] startTag[132,136] endTag[138,143]
            childNodes: Text[136,138] value="13"
          childNodes[1]: Element[143,153] name="li" name[144,146] content[147,148] startTag[143,147] endTag[148,153]
            childNodes: Text[147,148] value="5"
      childNodes[1]: Text[179,180] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html
  ><head><meta charset="utf-8" /><title>g488</title></head
  ><body
    ><main id="m488"
      ><p data-i="488">A&amp;B 12</p
      ><ul><li>13</li><li>5</li></ul></main
    ></body
  ></html
>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>g488</title></head><body><main id=m488><p data-i=488>A&B 12<ul><li>13<li>5</ul></main>
</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html><head><meta charset="utf-8"><title>g488</title></head><body><main id="m488"><p data-i="488">A&amp;B 12</p><ul><li>13</li><li>5</li></ul></main></body></html>

```
