## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,88|90,93|89,90|93,94]" attr[95,101|103,106|102,103|106,107]" open[0,108|1,4] open[108,115|109,114] text[115,214] close[214,222|216,221] open[222,228|223,227] attr[231,236|238,239|237,238|239,240]" open[228,241|229,230] attr[247,249|251,252|250,251|252,253]" attr[254,259|261,262|260,261|262,263]" attr[264,270|272,273|271,272|273,274]" attr[275,280|282,284|281,282|284,285]" attr[286,292|294,296|293,294|296,297]" open[241,299|242,246|297,298]/ close[299,303|301,302] close[303,310|305,309] attr[315,325|327,329|326,327|329,330]" attr[331,332|334,336|333,334|336,337]" attr[338,339|341,343|340,341|343,344]" open[310,346|311,314|344,345]/ attr[351,361|363,365|362,363|365,366]" attr[367,368|370,373|369,370|373,374]" attr[375,376|378,380|377,378|380,381]" open[346,383|347,350|381,382]/ text[383,384] close[384,390|386,389] text[390,391] end=391
```

## parses: tree

```
Document[0,391]
  childNodes: Element[0,390] name="svg" name[1,4] content[108,384] startTag[0,108] endTag[384,390]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,94] name="width" value="300" name[83,88] value[90,93]
    attributes[3]: Attribute[95,107] name="height" value="100" name[95,101] value[103,106]
    childNodes[0]: Element[108,222] name="style" name[109,114] content[115,214] startTag[108,115] endTag[214,222]
      childNodes: Text[115,214] value=".c{fill:green} #r{stroke:blue} rect[data-x]{stroke-width:9} g.k rect{fill:red} g > rect{opacity:.5}"
    childNodes[1]: Element[222,310] name="defs" name[223,227] content[228,303] startTag[222,228] endTag[303,310]
      childNodes: Element[228,303] name="g" name[229,230] content[241,299] startTag[228,241] endTag[299,303]
        attributes: Attribute[231,240] name="class" value="k" name[231,236] value[238,239]
        childNodes: Element[241,299] name="rect" selfClosing name[242,246] content[299,299] startTag[241,299]
          attributes[0]: Attribute[247,253] name="id" value="r" name[247,249] value[251,252]
          attributes[1]: Attribute[254,263] name="class" value="c" name[254,259] value[261,262]
          attributes[2]: Attribute[264,274] name="data-x" value="1" name[264,270] value[272,273]
          attributes[3]: Attribute[275,285] name="width" value="50" name[275,280] value[282,284]
          attributes[4]: Attribute[286,297] name="height" value="50" name[286,292] value[294,296]
    childNodes[2]: Element[310,346] name="use" selfClosing name[311,314] content[346,346] startTag[310,346]
      attributes[0]: Attribute[315,330] name="xlink:href" value="#r" name[315,325] value[327,329]
      attributes[1]: Attribute[331,337] name="x" value="10" name[331,332] value[334,336]
      attributes[2]: Attribute[338,344] name="y" value="10" name[338,339] value[341,343]
    childNodes[3]: Element[346,383] name="use" selfClosing name[347,350] content[383,383] startTag[346,383]
      attributes[0]: Attribute[351,366] name="xlink:href" value="#r" name[351,361] value[363,365]
      attributes[1]: Attribute[367,374] name="x" value="110" name[367,368] value[370,373]
      attributes[2]: Attribute[375,381] name="y" value="10" name[375,376] value[378,380]
    childNodes[4]: Text[383,384] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  width="300" height="100"
><style>.c{fill:green} #r{stroke:blue} rect[data-x]{stroke-width:9} g.k rect{fill:red} g > rect{opacity:.5}</style><defs><g class="k"><rect id="r" class="c" data-x="1" width="50" height="50"/></g></defs><use xlink:href="#r" x="10" y="10"/><use xlink:href="#r" x="110" y="10"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"inlineSvgStyles":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="300" height="100"><style>.c{fill:green} #r{stroke:blue} rect[data-x]{stroke-width:9} g.k rect{fill:red} g > rect{opacity:.5}</style><defs><g class="k"><rect id="r" class="c" data-x="1" width="50" height="50"/></g></defs><use xlink:href="#r" x="10" y="10"/><use xlink:href="#r" x="110" y="10"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="300" height="100"><style>.c{fill:green} #r{stroke:blue} rect[data-x]{stroke-width:9} g.k rect{fill:red} g > rect{opacity:.5}</style><defs><g class="k"><rect id="r" class="c" data-x="1" width="50" height="50"/></g></defs><use xlink:href="#r" x="10" y="10"/><use xlink:href="#r" x="110" y="10"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="300" height="100"><style>.c{fill:green} #r{stroke:blue} rect[data-x]{stroke-width:9} g.k rect{fill:red} g > rect{opacity:.5}</style><defs><g class="k"><rect id="r" class="c" data-x="1" width="50" height="50"/></g></defs><use xlink:href="#r" x="10" y="10"/><use xlink:href="#r" x="110" y="10"/>
</svg>

```
