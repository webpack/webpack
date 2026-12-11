## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,103|91,92|103,104]" open[0,105|1,4] text[105,110] attr[118,120|122,123|121,122|123,124]" open[110,125|111,117] text[125,134] attr[140,141|143,155|142,143|155,156]" attr[157,162|164,191|163,164|191,192]" open[134,194|135,139|192,193]/ text[194,199] close[199,208|201,207] text[208,213] attr[221,223|225,226|224,225|226,227]" open[213,228|214,220] text[228,237] attr[243,244|246,258|245,246|258,259]" open[237,261|238,242|259,260]/ text[261,266] close[266,275|268,274] text[275,280] attr[288,290|292,293|291,292|293,294]" open[280,296|281,287|294,295]/ text[296,301] attr[309,311|313,314|312,313|314,315]" open[301,317|302,308|315,316]/ text[317,322] attr[327,337|339,341|338,339|341,342]" open[322,344|323,326|342,343]/ text[344,349] attr[354,358|360,362|359,360|362,363]" attr[364,369|371,396|370,371|396,397]" open[349,399|350,353|397,398]/ text[399,404] attr[409,419|421,423|420,421|423,424]" open[404,426|405,408|424,425]/ text[426,431] attr[436,440|442,444|441,442|444,445]" attr[446,451|453,478|452,453|478,479]" open[431,481|432,435|479,480]/ text[481,482] close[482,488|484,487] text[488,489] end=489
```

## parses: tree

```
Document[0,489]
  childNodes: Element[0,488] name="svg" name[1,4] content[105,482] startTag[0,105] endTag[482,488]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,104] name="viewBox" value="0 0 100 100" name[83,90] value[92,103]
    childNodes[0]: Text[105,110] value="\n    "
    childNodes[1]: Element[110,208] name="symbol" name[111,117] content[125,199] startTag[110,125] endTag[199,208]
      attributes: Attribute[118,124] name="id" value="a" name[118,120] value[122,123]
      childNodes[0]: Text[125,134] value="\n        "
      childNodes[1]: Element[134,194] name="path" selfClosing name[135,139] content[194,194] startTag[134,194]
        attributes[0]: Attribute[140,156] name="d" value="M 10 10 H 90" name[140,141] value[143,155]
        attributes[1]: Attribute[157,192] name="style" value="stroke:black;stroke-width:2" name[157,162] value[164,191]
      childNodes[2]: Text[194,199] value="\n    "
    childNodes[2]: Text[208,213] value="\n    "
    childNodes[3]: Element[213,275] name="symbol" name[214,220] content[228,266] startTag[213,228] endTag[266,275]
      attributes: Attribute[221,227] name="id" value="b" name[221,223] value[225,226]
      childNodes[0]: Text[228,237] value="\n        "
      childNodes[1]: Element[237,261] name="path" selfClosing name[238,242] content[261,261] startTag[237,261]
        attributes: Attribute[243,259] name="d" value="M 10 20 H 90" name[243,244] value[246,258]
      childNodes[2]: Text[261,266] value="\n    "
    childNodes[4]: Text[275,280] value="\n    "
    childNodes[5]: Element[280,296] name="symbol" selfClosing name[281,287] content[296,296] startTag[280,296]
      attributes: Attribute[288,294] name="id" value="c" name[288,290] value[292,293]
    childNodes[6]: Text[296,301] value="\n    "
    childNodes[7]: Element[301,317] name="symbol" selfClosing name[302,308] content[317,317] startTag[301,317]
      attributes: Attribute[309,315] name="id" value="d" name[309,311] value[313,314]
    childNodes[8]: Text[317,322] value="\n    "
    childNodes[9]: Element[322,344] name="use" selfClosing name[323,326] content[344,344] startTag[322,344]
      attributes: Attribute[327,342] name="xlink:href" value="#a" name[327,337] value[339,341]
    childNodes[10]: Text[344,349] value="\n    "
    childNodes[11]: Element[349,399] name="use" selfClosing name[350,353] content[399,399] startTag[349,399]
      attributes[0]: Attribute[354,363] name="href" value="#b" name[354,358] value[360,362]
      attributes[1]: Attribute[364,397] name="style" value="stroke:red;stroke-width:2" name[364,369] value[371,396]
    childNodes[12]: Text[399,404] value="\n    "
    childNodes[13]: Element[404,426] name="use" selfClosing name[405,408] content[426,426] startTag[404,426]
      attributes: Attribute[409,424] name="xlink:href" value="#c" name[409,419] value[421,423]
    childNodes[14]: Text[426,431] value="\n    "
    childNodes[15]: Element[431,481] name="use" selfClosing name[432,435] content[481,481] startTag[431,481]
      attributes[0]: Attribute[436,445] name="href" value="#d" name[436,440] value[442,444]
      attributes[1]: Attribute[446,479] name="style" value="stroke:red;stroke-width:2" name[446,451] value[453,478]
    childNodes[16]: Text[481,482] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  viewBox="0 0 100 100"
>
    <symbol id="a">
        <path d="M 10 10 H 90" style="stroke:black;stroke-width:2"/>
    </symbol>
    <symbol id="b">
        <path d="M 10 20 H 90"/>
    </symbol>
    <symbol id="c"/>
    <symbol id="d"/>
    <use xlink:href="#a"/>
    <use href="#b" style="stroke:red;stroke-width:2"/>
    <use xlink:href="#c"/>
    <use href="#d" style="stroke:red;stroke-width:2"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"shortenSvgPathData":true,"cleanupSvgStructure":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><symbol id="a"><path stroke="#000" stroke-width="2" d="M10 10h80"/></symbol><symbol id="b"><path d="M10 20h80"/></symbol><symbol id="c"/><symbol id="d"/><use xlink:href="#a"/><use stroke="red" stroke-width="2" href="#b"/><use xlink:href="#c"/><use stroke="red" stroke-width="2" href="#d"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 100 100">
    <symbol id="a">
        <path d="M 10 10 H 90" style="stroke:black;stroke-width:2"/>
    </symbol>
    <symbol id="b">
        <path d="M 10 20 H 90"/>
    </symbol>
    <symbol id="c"/>
    <symbol id="d"/>
    <use xlink:href="#a"/>
    <use href="#b" style="stroke:red;stroke-width:2"/>
    <use xlink:href="#c"/>
    <use href="#d" style="stroke:red;stroke-width:2"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 100 100">
    <symbol id="a">
        <path d="M 10 10 H 90" style="stroke:black;stroke-width:2"/>
    </symbol>
    <symbol id="b">
        <path d="M 10 20 H 90"/>
    </symbol>
    <symbol id="c"/>
    <symbol id="d"/>
    <use xlink:href="#a"/>
    <use href="#b" style="stroke:red;stroke-width:2"/>
    <use xlink:href="#c"/>
    <use href="#d" style="stroke:red;stroke-width:2"/>
</svg>

```
