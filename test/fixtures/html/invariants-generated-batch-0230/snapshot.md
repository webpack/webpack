## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] open[22,28|23,27] attr[34,41|43,48|42,43|48,49]" open[28,50|29,33] open[50,57|51,56] text[57,61] close[61,69|63,68] close[69,76|71,75] open[76,82|77,81] attr[88,90|92,96|91,92|96,97]" open[82,98|83,87] attr[101,107|109,112|108,109|112,113]" open[98,114|99,100] text[114,123] close[123,127|125,126] open[127,131|128,130] open[131,135|132,134] text[135,136] close[136,141|138,140] open[141,145|142,144] text[145,146] close[146,151|148,150] close[151,156|153,155] close[156,163|158,162] close[163,170|165,169] close[170,177|172,176] text[177,178] end=178
```

## parses: tree

```
Document[0,178]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,178] name="html" name[17,21] content[22,178] startTag[16,22]
    childNodes[0]: Element[22,69] name="head" name[23,27] content[28,69] startTag[22,28]
      childNodes[0]: Element[28,50] name="meta" selfClosing name[29,33] content[50,50] startTag[28,50]
        attributes: Attribute[34,49] name="charset" value="utf-8" name[34,41] value[43,48]
      childNodes[1]: Element[50,69] name="title" name[51,56] content[57,61] startTag[50,57] endTag[61,69]
        childNodes: Text[57,61] value="g230"
    childNodes[1]: Element[76,178] name="body" name[77,81] content[82,178] startTag[76,82]
      childNodes[0]: Element[82,163] name="main" name[83,87] content[98,156] startTag[82,98] endTag[156,163]
        attributes: Attribute[88,97] name="id" value="m230" name[88,90] value[92,96]
        childNodes[0]: Element[98,127] name="p" name[99,100] content[114,123] startTag[98,114] endTag[123,127]
          attributes: Attribute[101,113] name="data-i" value="230" name[101,107] value[109,112]
          childNodes: Text[114,123] value="A&B 9"
        childNodes[1]: Element[127,156] name="ul" name[128,130] content[131,151] startTag[127,131] endTag[151,156]
          childNodes[0]: Element[131,141] name="li" name[132,134] content[135,136] startTag[131,135] endTag[136,141]
            childNodes: Text[135,136] value="2"
          childNodes[1]: Element[141,151] name="li" name[142,144] content[145,146] startTag[141,145] endTag[146,151]
            childNodes: Text[145,146] value="0"
      childNodes[1]: Text[177,178] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html
  ><head><meta charset="utf-8" /><title>g230</title></head
  ><body
    ><main id="m230"
      ><p data-i="230">A&amp;B 9</p
      ><ul><li>2</li><li>0</li></ul></main
    ></body
  ></html
>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>g230</title></head><body><main id=m230><p data-i=230>A&B 9<ul><li>2<li>0</ul></main>
</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html><head><meta charset="utf-8"><title>g230</title></head><body><main id="m230"><p data-i="230">A&amp;B 9</p><ul><li>2</li><li>0</li></ul></main></body></html>

```
