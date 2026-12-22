## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,43|41,42] open[43,47|44,45|45,46]/ comment[47,59|51,56|47,51]<!-- open[59,66|60,64|64,65]/ close[66,70|68,69] attr[73,80|82,92|81,82|92,93]" open[70,95|71,72|93,94]/ attr[98,100|102,106|101,102|106,107]" open[95,109|96,97|107,108]/ attr[114,118|120,125|119,120|125,126]" open[109,128|110,113|126,127]/ attr[131,136|138,142|137,138|142,143]" open[128,145|129,130|143,144]/ open[145,151|146,150] open[151,158|152,157] text[158,162] close[162,170|164,169] close[170,177|172,176] open[177,180|178,179] text[180,181] close[181,185|183,184] open[185,200|186,199] attr[203,208|210,221|209,210|221,222]" open[200,224|201,202|222,223]/ close[224,240|226,239] close[240,246|242,245] end=246
```

## parses: tree

```
Document[0,246]
  childNodes: Element[0,246] name="svg" name[1,4] content[40,240] startTag[0,40] endTag[240,246]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,70] name="g" name[41,42] content[43,66] startTag[40,43] endTag[66,70]
      childNodes[0]: Element[43,47] name="g" selfClosing name[44,45] content[47,47] startTag[43,47]
      childNodes[1]: Comment[47,59] value="empty"
      childNodes[2]: Element[59,66] name="defs" selfClosing name[60,64] content[66,66] startTag[59,66]
    childNodes[1]: Element[70,95] name="g" selfClosing name[71,72] content[95,95] startTag[70,95]
      attributes: Attribute[73,93] name="xmlns:p" value="urn:unused" name[73,80] value[82,92]
    childNodes[2]: Element[95,109] name="g" selfClosing name[96,97] content[109,109] startTag[95,109]
      attributes: Attribute[98,107] name="id" value="keep" name[98,100] value[102,106]
    childNodes[3]: Element[109,128] name="use" selfClosing name[110,113] content[128,128] startTag[109,128]
      attributes: Attribute[114,126] name="href" value="#keep" name[114,118] value[120,125]
    childNodes[4]: Element[128,145] name="g" selfClosing name[129,130] content[145,145] startTag[128,145]
      attributes: Attribute[131,143] name="class" value="keep" name[131,136] value[138,142]
    childNodes[5]: Element[145,177] name="defs" name[146,150] content[151,170] startTag[145,151] endTag[170,177]
      childNodes: Element[151,170] name="title" name[152,157] content[158,162] startTag[151,158] endTag[162,170]
        childNodes: Text[158,162] value="keep"
    childNodes[6]: Element[177,185] name="g" name[178,179] content[180,181] startTag[177,180] endTag[181,185]
      childNodes: Text[180,181] value=" "
    childNodes[7]: Element[185,240] name="foreignObject" name[186,199] content[200,224] startTag[185,200] endTag[224,240]
      childNodes: Element[200,224] name="g" selfClosing name[201,202] content[224,224] startTag[200,224]
        attributes: Attribute[203,222] name="xmlns" value="urn:foreign" name[203,208] value[210,221]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g><g/><!--empty--><defs/></g><g xmlns:p="urn:unused"/><g id="keep"/><use href="#keep"/><g class="keep"/><defs><title>keep</title></defs><g> </g><foreignObject><g xmlns="urn:foreign"/></foreignObject></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g><g/><defs/></g><g xmlns:p="urn:unused"/><g id="keep"/><use href="#keep"/><g class="keep"/><defs><title>keep</title></defs><g> </g><foreignObject><g xmlns="urn:foreign"/></foreignObject></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g id="keep"/><use href="#keep"/><g class="keep"/><defs><title>keep</title></defs><g> </g><foreignObject><g xmlns="urn:foreign"/></foreignObject></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"collapseWhitespace":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g id="keep"/><use href="#keep"/><g class="keep"/><defs><title>keep</title></defs><foreignObject><g xmlns="urn:foreign"/></foreignObject></svg>
```

## prints {"mode":"minify","shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":false}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g><g/><defs/></g><g xmlns:p="urn:unused"/><g id="keep"/><use href="#keep"/><g class="keep"/><defs><title>keep</title></defs><g> </g><foreignObject><g xmlns="urn:foreign"/></foreignObject></svg>
```
