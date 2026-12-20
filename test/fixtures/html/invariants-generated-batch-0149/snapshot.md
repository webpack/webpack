## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] open[22,28|23,27] attr[34,41|43,48|42,43|48,49]" open[28,50|29,33] open[50,57|51,56] text[57,61] close[61,69|63,68] close[69,76|71,75] open[76,82|77,81] attr[88,90|92,96|91,92|96,97]" open[82,98|83,87] attr[101,107|109,112|108,109|112,113]" open[98,114|99,100] text[114,124] close[124,128|126,127] open[128,132|129,131] open[132,136|133,135] text[136,138] close[138,143|140,142] open[143,147|144,146] text[147,149] close[149,154|151,153] close[154,159|156,158] close[159,166|161,165] close[166,173|168,172] close[173,180|175,179] text[180,181] end=181
```

## parses: tree

```
Document[0,181]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,181] name="html" name[17,21] content[22,181] startTag[16,22]
    childNodes[0]: Element[22,69] name="head" name[23,27] content[28,69] startTag[22,28]
      childNodes[0]: Element[28,50] name="meta" selfClosing name[29,33] content[50,50] startTag[28,50]
        attributes: Attribute[34,49] name="charset" value="utf-8" name[34,41] value[43,48]
      childNodes[1]: Element[50,69] name="title" name[51,56] content[57,61] startTag[50,57] endTag[61,69]
        childNodes: Text[57,61] value="g149"
    childNodes[1]: Element[76,181] name="body" name[77,81] content[82,181] startTag[76,82]
      childNodes[0]: Element[82,166] name="main" name[83,87] content[98,159] startTag[82,98] endTag[159,166]
        attributes: Attribute[88,97] name="id" value="m149" name[88,90] value[92,96]
        childNodes[0]: Element[98,128] name="p" name[99,100] content[114,124] startTag[98,114] endTag[124,128]
          attributes: Attribute[101,113] name="data-i" value="149" name[101,107] value[109,112]
          childNodes: Text[114,124] value="A&B 13"
        childNodes[1]: Element[128,159] name="ul" name[129,131] content[132,154] startTag[128,132] endTag[154,159]
          childNodes[0]: Element[132,143] name="li" name[133,135] content[136,138] startTag[132,136] endTag[138,143]
            childNodes: Text[136,138] value="16"
          childNodes[1]: Element[143,154] name="li" name[144,146] content[147,149] startTag[143,147] endTag[149,154]
            childNodes: Text[147,149] value="11"
      childNodes[1]: Text[180,181] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html
  ><head><meta charset="utf-8" /><title>g149</title></head
  ><body
    ><main id="m149"
      ><p data-i="149">A&amp;B 13</p
      ><ul><li>16</li><li>11</li></ul></main
    ></body
  ></html
>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>g149</title></head><body><main id=m149><p data-i=149>A&B 13<ul><li>16<li>11</ul></main>
</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html><head><meta charset="utf-8"><title>g149</title></head><body><main id="m149"><p data-i="149">A&amp;B 13</p><ul><li>16</li><li>11</li></ul></main></body></html>

```
