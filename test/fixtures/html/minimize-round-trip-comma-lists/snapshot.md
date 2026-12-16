## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]" attr[19,25|27,46|26,27|46,47]" open[0,48|1,6] text[48,49] open[49,54|50,53] attr[60,65|67,71|66,67|71,72]" attr[73,79|81,96|80,81|96,97]" open[54,98|55,59] close[98,104|100,103] text[104,105] attr[110,115|117,171|116,117|171,172]" attr[173,179|181,189|180,181|189,190]" attr[191,194|196,228|195,196|228,229]" open[105,230|106,109] text[230,231] attr[238,242|244,248|243,244|248,249]" attr[250,256|258,274|257,258|274,275]" open[231,276|232,237] text[276,277] open[277,282|278,281] attr[288,293|295,299|294,295|299,300]" attr[301,307|309,320|308,309|320,321]" open[282,322|283,287] close[322,328|324,327] text[328,329] end=329
```

## parses: tree

```
Document[0,329]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,48] name="input" selfClosing name[1,6] content[48,48] startTag[0,48]
        attributes[0]: Attribute[7,18] name="type" value="file" name[7,11] value[13,17]
        attributes[1]: Attribute[19,47] name="accept" value=" image/ png , .jpg " name[19,25] value[27,46]
      childNodes[1]: Text[48,49] value="\n"
      childNodes[2]: Element[49,104] name="map" name[50,53] content[54,98] startTag[49,54] endTag[98,104]
        childNodes: Element[54,98] name="area" selfClosing name[55,59] content[98,98] startTag[54,98]
          attributes[0]: Attribute[60,72] name="shape" value="poly" name[60,65] value[67,71]
          attributes[1]: Attribute[73,97] name="coords" value=" 1 2 , 3 , 4 5 " name[73,79] value[81,96]
      childNodes[3]: Text[104,105] value="\n"
      childNodes[4]: Element[105,230] name="img" selfClosing name[106,109] content[230,230] startTag[105,230]
        attributes[0]: Attribute[110,172] name="sizes" value=" (min-width: 1px) and (max-width: 2px) 100px ,  200px " name[110,115] value[117,171]
        attributes[1]: Attribute[173,190] name="srcset" value="a.png 1x" name[173,179] value[181,189]
        attributes[2]: Attribute[191,229] name="alt" value="media condition keeps its spaces" name[191,194] value[196,228]
      childNodes[5]: Text[230,231] value="\n"
      childNodes[6]: Element[231,276] name="input" selfClosing name[232,237] content[276,276] startTag[231,276]
        attributes[0]: Attribute[238,249] name="type" value="file" name[238,242] value[244,248]
        attributes[1]: Attribute[250,275] name="accept" value="  .png ,  .jpg  " name[250,256] value[258,274]
      childNodes[7]: Text[276,277] value="\n"
      childNodes[8]: Element[277,328] name="map" name[278,281] content[282,322] startTag[277,282] endTag[322,328]
        childNodes: Element[282,322] name="area" selfClosing name[283,287] content[322,322] startTag[282,322]
          attributes[0]: Attribute[288,300] name="shape" value="rect" name[288,293] value[295,299]
          attributes[1]: Attribute[301,321] name="coords" value=" 1 , 2 , 3 " name[301,307] value[309,320]
      childNodes[9]: Text[328,329] value="\n"
```

## parses: errors

```
warning[0,48]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="file" accept=" image/ png , .jpg " />
<map><area shape="poly" coords=" 1 2 , 3 , 4 5 " /></map>
<img
  sizes=" (min-width: 1px) and (max-width: 2px) 100px ,  200px "
  srcset="a.png 1x"
  alt="media condition keeps its spaces"
/>
<input type="file" accept="  .png ,  .jpg  " />
<map><area shape="rect" coords=" 1 , 2 , 3 " /></map>

```

## prints {"mode":"minify"}: code

```
<input type=file accept="image/ png,.jpg">
<map><area shape=poly coords="1 2,3,4 5"></map>
<img sizes="(min-width: 1px) and (max-width: 2px) 100px,200px" srcset="a.png 1x" alt="media condition keeps its spaces">
<input type=file accept=.png,.jpg>
<map><area shape=rect coords=1,2,3></map>

```

## prints {"mode":"copy"}: code

```
<input type="file" accept=" image/ png , .jpg ">
<map><area shape="poly" coords=" 1 2 , 3 , 4 5 "></map>
<img sizes=" (min-width: 1px) and (max-width: 2px) 100px ,  200px " srcset="a.png 1x" alt="media condition keeps its spaces">
<input type="file" accept="  .png ,  .jpg  ">
<map><area shape="rect" coords=" 1 , 2 , 3 "></map>

```
