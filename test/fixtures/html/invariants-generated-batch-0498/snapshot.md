## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] open[22,28|23,27] attr[34,41|43,48|42,43|48,49]" open[28,50|29,33] open[50,57|51,56] text[57,61] close[61,69|63,68] close[69,76|71,75] open[76,82|77,81] attr[88,90|92,96|91,92|96,97]" open[82,98|83,87] attr[101,107|109,112|108,109|112,113]" open[98,114|99,100] text[114,123] close[123,127|125,126] open[127,131|128,130] open[131,135|132,134] text[135,136] close[136,141|138,140] open[141,145|142,144] text[145,147] close[147,152|149,151] close[152,157|154,156] close[157,164|159,163] close[164,171|166,170] close[171,178|173,177] text[178,179] end=179
```

## parses: tree

```
Document[0,179]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,179] name="html" name[17,21] content[22,179] startTag[16,22]
    childNodes[0]: Element[22,69] name="head" name[23,27] content[28,69] startTag[22,28]
      childNodes[0]: Element[28,50] name="meta" selfClosing name[29,33] content[50,50] startTag[28,50]
        attributes: Attribute[34,49] name="charset" value="utf-8" name[34,41] value[43,48]
      childNodes[1]: Element[50,69] name="title" name[51,56] content[57,61] startTag[50,57] endTag[61,69]
        childNodes: Text[57,61] value="g498"
    childNodes[1]: Element[76,179] name="body" name[77,81] content[82,179] startTag[76,82]
      childNodes[0]: Element[82,164] name="main" name[83,87] content[98,157] startTag[82,98] endTag[157,164]
        attributes: Attribute[88,97] name="id" value="m498" name[88,90] value[92,96]
        childNodes[0]: Element[98,127] name="p" name[99,100] content[114,123] startTag[98,114] endTag[123,127]
          attributes: Attribute[101,113] name="data-i" value="498" name[101,107] value[109,112]
          childNodes: Text[114,123] value="A&B 5"
        childNodes[1]: Element[127,157] name="ul" name[128,130] content[131,152] startTag[127,131] endTag[152,157]
          childNodes[0]: Element[131,141] name="li" name[132,134] content[135,136] startTag[131,135] endTag[136,141]
            childNodes: Text[135,136] value="4"
          childNodes[1]: Element[141,152] name="li" name[142,144] content[145,147] startTag[141,145] endTag[147,152]
            childNodes: Text[145,147] value="15"
      childNodes[1]: Text[178,179] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html
  ><head><meta charset="utf-8" /><title>g498</title></head
  ><body
    ><main id="m498"
      ><p data-i="498">A&amp;B 5</p
      ><ul><li>4</li><li>15</li></ul></main
    ></body
  ></html
>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>g498</title></head><body><main id=m498><p data-i=498>A&B 5<ul><li>4<li>15</ul></main>
</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html><head><meta charset="utf-8"><title>g498</title></head><body><main id="m498"><p data-i="498">A&amp;B 5</p><ul><li>4</li><li>15</li></ul></main></body></html>

```
