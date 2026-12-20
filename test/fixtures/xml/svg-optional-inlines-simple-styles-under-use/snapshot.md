## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,88|90,93|89,90|93,94]" attr[95,101|103,106|102,103|106,107]" open[0,108|1,4] open[108,115|109,114] text[115,174] close[174,182|176,181] open[182,188|183,187] attr[191,196|198,199|197,198|199,200]" open[188,201|189,190] attr[207,209|211,212|210,211|212,213]" attr[214,219|221,222|220,221|222,223]" attr[224,230|232,233|231,232|233,234]" attr[235,240|242,244|241,242|244,245]" attr[246,252|254,256|253,254|256,257]" open[201,259|202,206|257,258]/ close[259,263|261,262] close[263,270|265,269] attr[275,285|287,289|286,287|289,290]" attr[291,292|294,296|293,294|296,297]" attr[298,299|301,303|300,301|303,304]" open[270,306|271,274|304,305]/ attr[311,321|323,325|322,323|325,326]" attr[327,328|330,333|329,330|333,334]" attr[335,336|338,340|337,338|340,341]" open[306,343|307,310|341,342]/ close[343,349|345,348] text[349,350] end=350
```

## parses: tree

```
Document[0,350]
  childNodes: Element[0,349] name="svg" name[1,4] content[108,343] startTag[0,108] endTag[343,349]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,94] name="width" value="300" name[83,88] value[90,93]
    attributes[3]: Attribute[95,107] name="height" value="100" name[95,101] value[103,106]
    childNodes[0]: Element[108,182] name="style" name[109,114] content[115,174] startTag[108,115] endTag[174,182]
      childNodes: Text[115,174] value=".c{fill:green} #r{stroke:blue} rect[data-x]{stroke-width:9}"
    childNodes[1]: Element[182,270] name="defs" name[183,187] content[188,263] startTag[182,188] endTag[263,270]
      childNodes: Element[188,263] name="g" name[189,190] content[201,259] startTag[188,201] endTag[259,263]
        attributes: Attribute[191,200] name="class" value="k" name[191,196] value[198,199]
        childNodes: Element[201,259] name="rect" selfClosing name[202,206] content[259,259] startTag[201,259]
          attributes[0]: Attribute[207,213] name="id" value="r" name[207,209] value[211,212]
          attributes[1]: Attribute[214,223] name="class" value="c" name[214,219] value[221,222]
          attributes[2]: Attribute[224,234] name="data-x" value="1" name[224,230] value[232,233]
          attributes[3]: Attribute[235,245] name="width" value="50" name[235,240] value[242,244]
          attributes[4]: Attribute[246,257] name="height" value="50" name[246,252] value[254,256]
    childNodes[2]: Element[270,306] name="use" selfClosing name[271,274] content[306,306] startTag[270,306]
      attributes[0]: Attribute[275,290] name="xlink:href" value="#r" name[275,285] value[287,289]
      attributes[1]: Attribute[291,297] name="x" value="10" name[291,292] value[294,296]
      attributes[2]: Attribute[298,304] name="y" value="10" name[298,299] value[301,303]
    childNodes[3]: Element[306,343] name="use" selfClosing name[307,310] content[343,343] startTag[306,343]
      attributes[0]: Attribute[311,326] name="xlink:href" value="#r" name[311,321] value[323,325]
      attributes[1]: Attribute[327,334] name="x" value="110" name[327,328] value[330,333]
      attributes[2]: Attribute[335,341] name="y" value="10" name[335,336] value[338,340]
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  width="300" height="100"
><style>.c{fill:green} #r{stroke:blue} rect[data-x]{stroke-width:9}</style><defs><g class="k"><rect id="r" class="c" data-x="1" width="50" height="50"/></g></defs><use xlink:href="#r" x="10" y="10"/><use xlink:href="#r" x="110" y="10"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="300" height="100"><defs><g class="k"><rect id="r" data-x="1" width="50" height="50" style="fill:green;stroke-width:9;stroke:blue"/></g></defs><use xlink:href="#r" x="10" y="10"/><use xlink:href="#r" x="110" y="10"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="300" height="100"><style>.c{fill:green} #r{stroke:blue} rect[data-x]{stroke-width:9}</style><defs><g class="k"><rect id="r" class="c" data-x="1" width="50" height="50"/></g></defs><use xlink:href="#r" x="10" y="10"/><use xlink:href="#r" x="110" y="10"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="300" height="100"><style>.c{fill:green} #r{stroke:blue} rect[data-x]{stroke-width:9}</style><defs><g class="k"><rect id="r" class="c" data-x="1" width="50" height="50"/></g></defs><use xlink:href="#r" x="10" y="10"/><use xlink:href="#r" x="110" y="10"/></svg>

```
