## tokenizes: tokens

```
attr[5,10|12,17|11,12|17,18]" open[0,19|1,4] text[19,51] close[51,57|53,56] text[57,58] attr[61,65|67,77|66,67|77,78]" open[58,79|59,60] text[79,105] close[105,109|107,108] text[109,110] attr[113,117|119,135|118,119|135,136]" open[110,137|111,112] text[137,150] close[150,154|152,153] text[154,155] open[155,162|156,161] open[162,166|163,165] attr[170,177|179,181|178,179|181,182]" open[166,183|167,169] text[183,199] close[199,204|201,203] attr[208,215|217,219|216,217|219,220]" open[204,221|205,207] text[221,255] close[255,260|257,259] attr[264,271|273,278|272,273|278,279]" open[260,280|261,263] text[280,290] close[290,295|292,294] close[295,300|297,299] close[300,308|302,307] text[308,309] attr[313,318|320,322|319,320|322,323]" open[309,324|310,312] open[324,328|325,327] text[328,347] close[347,352|349,351] close[352,357|354,356] text[357,358] attr[362,367|369,374|368,369|374,375]" open[358,376|359,361] open[376,380|377,379] text[380,400] close[400,405|402,404] close[405,410|407,409] text[410,411] attr[418,422|424,428|423,424|428,429]" attr[430,436|438,450|437,438|450,451]" open[411,452|412,417] text[452,453] attr[458,464|466,475|465,466|475,476]" attr[477,480|482,503|481,482|503,504]" open[453,505|454,457] text[505,506] attr[512,516|518,526|517,518|526,527]" attr[528,535|537,573|536,537|573,574]" open[506,575|507,511] text[575,576] attr[584,588|590,607|589,590|607,608]" open[576,609|577,583] text[609,620] close[620,629|622,628] text[629,630] attr[637,641|643,652|642,643|652,653]" open[630,654|631,636] text[654,673] close[673,681|675,680] text[681,682] attr[687,689|691,692|690,691|692,693]" open[682,694|683,686] text[694,720] close[720,726|722,725] text[726,727] end=727
```

## parses: tree

```
Document[0,727]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,57] name="div" name[1,4] content[19,51] startTag[0,19] endTag[51,57]
        attributes: Attribute[5,18] name="class" value="  a b" name[5,10] value[12,17]
        childNodes: Text[19,51] value="nbsp is a class token of its own"
      childNodes[1]: Text[57,58] value="\n"
      childNodes[2]: Element[58,109] name="a" name[59,60] content[79,105] startTag[58,79] endTag[105,109]
        attributes: Attribute[61,78] name="href" value=" nbsp.html" name[61,65] value[67,77]
        childNodes: Text[79,105] value="nbsp is not url whitespace"
      childNodes[3]: Text[109,110] value="\n"
      childNodes[4]: Element[110,154] name="a" name[111,112] content[137,150] startTag[110,137] endTag[150,154]
        attributes: Attribute[113,136] name="href" value="  trimmed.html  " name[113,117] value[119,135]
        childNodes: Text[137,150] value="ascii ends go"
      childNodes[5]: Text[154,155] value="\n"
      childNodes[6]: Element[155,308] name="table" name[156,161] content[162,300] startTag[155,162] endTag[300,308]
        childNodes: Element[162,300] name="tbody" name[163,165] content[166,300]
          childNodes: Element[162,295] name="tr" name[163,165] content[166,295] startTag[162,166]
            childNodes[0]: Element[166,204] name="td" name[167,169] content[183,199] startTag[166,183] endTag[199,204]
              attributes: Attribute[170,182] name="colspan" value=" 2" name[170,177] value[179,181]
              childNodes: Text[183,199] value="unparsable stays"
            childNodes[1]: Element[204,260] name="td" name[205,207] content[221,255] startTag[204,221] endTag[255,260]
              attributes: Attribute[208,220] name="colspan" value="+2" name[208,215] value[217,219]
              childNodes: Text[221,255] value="plus is not a non-negative integer"
            childNodes[2]: Element[260,295] name="td" name[261,263] content[280,290] startTag[260,280] endTag[290,295]
              attributes: Attribute[264,279] name="colspan" value=" 007 " name[264,271] value[273,278]
              childNodes: Text[280,290] value="normalizes"
      childNodes[7]: Text[308,309] value="\n"
      childNodes[8]: Element[309,357] name="ol" name[310,312] content[324,352] startTag[309,324] endTag[352,357]
        attributes: Attribute[313,323] name="start" value="+5" name[313,318] value[320,322]
        childNodes: Element[324,352] name="li" name[325,327] content[328,347] startTag[324,328] endTag[347,352]
          childNodes: Text[328,347] value="signed accepts plus"
      childNodes[9]: Text[357,358] value="\n"
      childNodes[10]: Element[358,410] name="ol" name[359,361] content[376,405] startTag[358,376] endTag[405,410]
        attributes: Attribute[362,375] name="start" value=" -05 " name[362,367] value[369,374]
        childNodes: Element[376,405] name="li" name[377,379] content[380,400] startTag[376,380] endTag[400,405]
          childNodes: Text[380,400] value="signed accepts minus"
      childNodes[11]: Text[410,411] value="\n"
      childNodes[12]: Element[411,452] name="input" selfClosing name[412,417] content[452,452] startTag[411,452]
        attributes[0]: Attribute[418,429] name="type" value="file" name[418,422] value[424,428]
        attributes[1]: Attribute[430,451] name="accept" value=" .png , .jpg" name[430,436] value[438,450]
      childNodes[13]: Text[452,453] value="\n"
      childNodes[14]: Element[453,505] name="img" selfClosing name[454,457] content[505,505] startTag[453,505]
        attributes[0]: Attribute[458,476] name="srcset" value="a.png  1x" name[458,464] value[466,475]
        attributes[1]: Attribute[477,504] name="alt" value="nbsp descriptor stays" name[477,480] value[482,503]
      childNodes[15]: Text[505,506] value="\n"
      childNodes[16]: Element[506,575] name="meta" selfClosing name[507,511] content[575,575] startTag[506,575]
        attributes[0]: Attribute[512,527] name="name" value="viewport" name[512,516] value[518,526]
        attributes[1]: Attribute[528,574] name="content" value=" width=device-width, initial-scale=1" name[528,535] value[537,573]
      childNodes[17]: Text[575,576] value="\n"
      childNodes[18]: Element[576,629] name="script" name[577,583] content[609,620] startTag[576,609] endTag[620,629]
        attributes: Attribute[584,608] name="type" value=" application/json" name[584,588] value[590,607]
        childNodes: Text[609,620] value="{ \"a\" : 1 }"
      childNodes[19]: Text[629,630] value="\n"
      childNodes[20]: Element[630,681] name="style" name[631,636] content[654,673] startTag[630,654] endTag[673,681]
        attributes: Attribute[637,653] name="type" value=" text/css" name[637,641] value[643,652]
        childNodes: Text[654,673] value="a { color : red ; }"
      childNodes[21]: Text[681,682] value="\n"
      childNodes[22]: Element[682,726] name="aİx" name[683,686] content[694,720] startTag[682,694] endTag[720,726]
        attributes: Attribute[687,693] name="id" value="x" name[687,689] value[691,692]
        childNodes: Text[694,720] value="only ascii folds in a name"
      childNodes[23]: Text[726,727] value="\n"
```

## parses: errors

```
warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="  a b">nbsp is a class token of its own</div>
<a href=" nbsp.html">nbsp is not url whitespace</a>
<a href="  trimmed.html  ">ascii ends go</a>
<table
  ><tr
    ><td colspan=" 2">unparsable stays</td
    ><td colspan="+2">plus is not a non-negative integer</td
    ><td colspan=" 007 ">normalizes</td></tr
  ></table
>
<ol start="+5"><li>signed accepts plus</li></ol>
<ol start=" -05 "><li>signed accepts minus</li></ol>
<input type="file" accept=" .png , .jpg" />
<img srcset="a.png  1x" alt="nbsp descriptor stays" />
<meta name="viewport" content=" width=device-width, initial-scale=1" />
<script type=" application/json">{ "a" : 1 }</script>
<style type=" text/css">a { color : red ; }</style>
<AİX ID="x">only ascii folds in a name</AİX>

```

## prints {"mode":"minify"}: code

```
<div class="  a b">nbsp is a class token of its own</div>
<a href= nbsp.html>nbsp is not url whitespace</a>
<a href=trimmed.html>ascii ends go</a>
<table><tr><td colspan= 2>unparsable stays<td colspan=+2>plus is not a non-negative integer<td colspan=7>normalizes</table>
<ol start=5><li>signed accepts plus</ol>
<ol start=-5><li>signed accepts minus</ol>
<input type=file accept= .png,.jpg>
<img srcset="a.png  1x" alt="nbsp descriptor stays">
<meta name=viewport content=" width=device-width,initial-scale=1">
<script type= application/json>{ "a" : 1 }</script>
<style type= text/css>a { color : red ; }</style>
<aİx id=x>only ascii folds in a name</aİx>

```

## prints {"mode":"copy"}: code

```
<div class="  a b">nbsp is a class token of its own</div>
<a href=" nbsp.html">nbsp is not url whitespace</a>
<a href="  trimmed.html  ">ascii ends go</a>
<table><tr><td colspan=" 2">unparsable stays</td><td colspan="+2">plus is not a non-negative integer</td><td colspan=" 007 ">normalizes</td></tr></table>
<ol start="+5"><li>signed accepts plus</li></ol>
<ol start=" -05 "><li>signed accepts minus</li></ol>
<input type="file" accept=" .png , .jpg">
<img srcset="a.png  1x" alt="nbsp descriptor stays">
<meta name="viewport" content=" width=device-width, initial-scale=1">
<script type=" application/json">{ "a" : 1 }</script>
<style type=" text/css">a { color : red ; }</style>
<AİX ID="x">only ascii folds in a name</AİX>

```
