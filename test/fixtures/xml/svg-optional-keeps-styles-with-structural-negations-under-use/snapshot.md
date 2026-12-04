## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,47|41,46] text[47,79] close[79,87|81,86] open[87,93|88,92] attr[99,101|103,104|102,103|104,105]" open[93,107|94,98|105,106]/ close[107,114|109,113] attr[119,123|125,127|124,125|127,128]" open[114,130|115,118|128,129]/ close[130,136|132,135] text[136,137] end=137
```

## parses: tree

```
Document[0,137]
  childNodes: Element[0,136] name="svg" name[1,4] content[40,130] startTag[0,40] endTag[130,136]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,87] name="style" name[41,46] content[47,79] startTag[40,47] endTag[79,87]
      childNodes: Text[47,79] value="rect:not(:first-child){fill:red}"
    childNodes[1]: Element[87,114] name="defs" name[88,92] content[93,107] startTag[87,93] endTag[107,114]
      childNodes: Element[93,107] name="rect" selfClosing name[94,98] content[107,107] startTag[93,107]
        attributes: Attribute[99,105] name="id" value="r" name[99,101] value[103,104]
    childNodes[2]: Element[114,130] name="use" selfClosing name[115,118] content[130,130] startTag[114,130]
      attributes: Attribute[119,128] name="href" value="#r" name[119,123] value[125,127]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>rect:not(:first-child){fill:red}</style><defs><rect id="r"/></defs><use href="#r"/></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style>rect:not(:first-child){fill:red}</style><defs><rect id="r"/></defs><use href="#r"/></svg>
```
