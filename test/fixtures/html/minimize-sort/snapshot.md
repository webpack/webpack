## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,30] open[30,37|31,36] text[37,41] close[41,49|43,48] text[49,50] close[50,57|52,56] text[57,58] open[58,64|59,63] text[64,65] attr[70,72|74,75|73,74|75,76]" attr[77,79|81,82|80,81|82,83]" attr[84,86|88,89|87,88|89,90]" attr[91,96|98,106|97,98|106,107]" open[65,108|66,69] text[108,138] close[138,144|140,143] text[144,145] attr[150,155|157,162|156,157|162,163]" open[145,164|146,149] text[164,194] close[194,200|196,199] text[200,201] attr[204,208|210,212|209,210|212,213]" attr[214,218|220,225|219,220|225,226]" open[201,227|202,203] text[227,255] close[255,259|257,258] text[259,260] open[260,265|261,264] attr[271,273|275,276|274,275|276,277]" attr[278,280|282,283|281,282|283,284]" open[265,286|266,270|284,285]/ close[286,292|288,291] text[292,293] attr[298,307|309,310|308,309|310,311]" open[293,312|294,297] text[312,340] close[340,346|342,345] text[346,347] attr[355,358|360,365|359,360|365,366]" attr[367,371|373,388|372,373|388,389]" attr[390,395|-1,-1] open[347,396|348,354] close[396,405|398,404] text[405,406] close[406,413|408,412] text[413,414] close[414,421|416,420] text[421,422] end=422
```

## parses: tree

```
Document[0,422]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,422] name="html" name[17,21] content[22,422] startTag[16,22]
    childNodes[0]: Element[23,50] name="head" name[24,28] content[29,50] startTag[23,29]
      childNodes[0]: Text[29,30] value="\n"
      childNodes[1]: Element[30,49] name="title" name[31,36] content[37,41] startTag[30,37] endTag[41,49]
        childNodes: Text[37,41] value="Sort"
      childNodes[2]: Text[49,50] value="\n"
    childNodes[1]: Text[57,58] value="\n"
    childNodes[2]: Element[58,422] name="body" name[59,63] content[64,422] startTag[58,64]
      childNodes[0]: Text[64,65] value="\n"
      childNodes[1]: Element[65,144] name="div" name[66,69] content[108,138] startTag[65,108] endTag[138,144]
        attributes[0]: Attribute[70,76] name="zz" value="1" name[70,72] value[74,75]
        attributes[1]: Attribute[77,83] name="aa" value="2" name[77,79] value[81,82]
        attributes[2]: Attribute[84,90] name="mm" value="3" name[84,86] value[88,89]
        attributes[3]: Attribute[91,107] name="class" value="zz aa mm" name[91,96] value[98,106]
        childNodes: Text[108,138] value="attributes and class both sort"
      childNodes[2]: Text[144,145] value="\n"
      childNodes[3]: Element[145,200] name="div" name[146,149] content[164,194] startTag[145,164] endTag[194,200]
        attributes: Attribute[150,163] name="class" value="b a b" name[150,155] value[157,162]
        childNodes: Text[164,194] value="duplicates go, whichever order"
      childNodes[4]: Text[200,201] value="\n"
      childNodes[5]: Element[201,259] name="a" name[202,203] content[227,255] startTag[201,227] endTag[255,259]
        attributes[0]: Attribute[204,213] name="href" value="/x" name[204,208] value[210,212]
        attributes[1]: Attribute[214,226] name="ping" value="/z /a" name[214,218] value[220,225]
        childNodes: Text[227,255] value="ping keeps its request order"
      childNodes[6]: Text[259,260] value="\n"
      childNodes[7]: Element[260,292] name="svg" svg name[261,264] content[265,286] startTag[260,265] endTag[286,292]
        childNodes: Element[265,286] name="rect" svg selfClosing name[266,270] content[286,286] startTag[265,286]
          attributes[0]: Attribute[271,277] name="zz" value="1" name[271,273] value[275,276]
          attributes[1]: Attribute[278,284] name="aa" value="2" name[278,280] value[282,283]
      childNodes[8]: Text[292,293] value="\n"
      childNodes[9]: Element[293,346] name="div" name[294,297] content[312,340] startTag[293,312] endTag[340,346]
        attributes: Attribute[298,311] name="data-only" value="1" name[298,307] value[309,310]
        childNodes: Text[312,340] value="one attribute needs no order"
      childNodes[10]: Text[346,347] value="\n"
      childNodes[11]: Element[347,405] name="script" name[348,354] content[396,396] startTag[347,396] endTag[396,405]
        attributes[0]: Attribute[355,366] name="src" value="/a.js" name[355,358] value[360,365]
        attributes[1]: Attribute[367,389] name="type" value="text/javascript" name[367,371] value[373,388]
        attributes[2]: Attribute[390,395] name="async" name[390,395]
      childNodes[12]: Text[405,422] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
<head>
<title>Sort</title>
</head>
<body>
<div zz="1" aa="2" mm="3" class="zz aa mm">attributes and class both sort</div>
<div class="b a b">duplicates go, whichever order</div>
<a href="/x" ping="/z /a">ping keeps its request order</a>
<svg><rect zz="1" aa="2" /></svg>
<div data-only="1">one attribute needs no order</div>
<script src="/a.js" type="text/javascript" async></script>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>Sort</title></head><body>
<div zz=1 aa=2 mm=3 class="zz aa mm">attributes and class both sort</div>
<div class="b a">duplicates go, whichever order</div>
<a href=/x ping="/z /a">ping keeps its request order</a>
<svg><rect zz=1 aa=2 /></svg>
<div data-only=1>one attribute needs no order</div>
<script src=/a.js type=text/javascript async></script>


</body></html>
```

## prints {"mode":"minify","removeRedundantAttributes":true,"sortAttributes":true,"sortTokenLists":true}: code

```
<!doctype html><head><title>Sort</title></head><body>
<div aa=2 class="aa mm zz" zz=1 mm=3>attributes and class both sort</div>
<div class="a b">duplicates go, whichever order</div>
<a href=/x ping="/z /a">ping keeps its request order</a>
<svg><rect zz=1 aa=2 /></svg>
<div data-only=1>one attribute needs no order</div>
<script async src=/a.js></script>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<head>
<title>Sort</title>
</head>
<body>
<div zz="1" aa="2" mm="3" class="zz aa mm">attributes and class both sort</div>
<div class="b a b">duplicates go, whichever order</div>
<a href="/x" ping="/z /a">ping keeps its request order</a>
<svg><rect zz="1" aa="2"/></svg>
<div data-only="1">one attribute needs no order</div>
<script src="/a.js" type="text/javascript" async></script>
</body>
</html>

```
