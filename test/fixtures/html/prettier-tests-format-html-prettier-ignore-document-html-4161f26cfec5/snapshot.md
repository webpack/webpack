## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,27|29,34|28,29|34,35]" attr[36,40|42,44|41,42|44,45]" open[16,46|17,21] text[46,49] open[49,55|50,54] text[55,60] attr[66,73|75,80|74,75|80,81]" open[60,82|61,65] text[82,87] attr[93,103|105,120|104,105|120,121]" attr[122,129|131,138|130,131|138,139]" open[87,140|88,92] text[140,145] open[145,152|146,151] text[152,157] close[157,165|159,164] text[165,168] close[168,175|170,174] text[175,178] open[178,184|179,183] text[184,189] comment[189,213|193,210|189,193]<!-- text[213,218] open[218,221|219,220] text[221,250] close[250,254|252,253] text[254,260] comment[260,284|264,281|260,264]<!-- text[284,289] attr[292,301|307,312|306,307|312,313]" open[289,314|290,291] text[314,343] close[343,347|345,346] text[347,353] comment[353,377|357,374|353,357]<!-- text[377,382] open[382,393|383,385] open[393,397|394,396] text[397,405] close[405,417|407,409] open[417,421|418,420] text[421,427] open[427,430|428,429] text[430,431] close[431,435|433,434] open[435,440|436,439] open[440,445|441,444] text[445,451] close[451,457|453,456] close[457,463|459,462] close[463,473|465,467] close[473,478|475,477] text[478,484] comment[484,508|488,505|484,488]<!-- text[508,513] open[513,518|514,517] text[518,528] close[528,534|530,533] text[534,540] comment[540,564|544,561|540,544]<!-- text[564,569] open[569,573|570,572] comment[573,587|577,584|573,577]<!-- open[587,591|588,590] text[591,602] close[602,607|604,606] comment[607,621|611,618|607,611]<!-- open[621,625|622,624] text[625,637] close[637,642|639,641] comment[642,654|646,651|642,646]<!-- close[654,659|656,658] text[659,665] comment[665,689|669,686|665,669]<!-- text[689,694] open[694,700|695,697|698,699]/ text[700,703] close[703,710|705,709] text[710,711] close[711,718|713,717] text[718,719] end=719
```

## parses: tree

```
Document[0,719]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,719] name="html" name[17,21] content[46,719] startTag[16,46]
    attributes[0]: Attribute[22,35] name="class" value="no-js" name[22,27] value[29,34]
    attributes[1]: Attribute[36,45] name="lang" value="en" name[36,40] value[42,44]
    childNodes[0]: Element[49,168] name="head" name[50,54] content[55,168] startTag[49,55]
      childNodes[0]: Text[55,60] value="\n    "
      childNodes[1]: Element[60,82] name="meta" selfClosing name[61,65] content[82,82] startTag[60,82]
        attributes: Attribute[66,81] name="charset" value="utf-8" name[66,73] value[75,80]
      childNodes[2]: Text[82,87] value="\n    "
      childNodes[3]: Element[87,140] name="meta" selfClosing name[88,92] content[140,140] startTag[87,140]
        attributes[0]: Attribute[93,121] name="http-equiv" value="x-ua-compatible" name[93,103] value[105,120]
        attributes[1]: Attribute[122,139] name="content" value="ie=edge" name[122,129] value[131,138]
      childNodes[4]: Text[140,145] value="\n    "
      childNodes[5]: Element[145,165] name="title" name[146,151] content[152,157] startTag[145,152] endTag[157,165]
        childNodes: Text[152,157] value="Title"
      childNodes[6]: Text[165,168] value="\n  "
    childNodes[1]: Text[175,178] value="\n  "
    childNodes[2]: Element[178,719] name="body" name[179,183] content[184,719] startTag[178,184]
      childNodes[0]: Text[184,189] value="\n    "
      childNodes[1]: Comment[189,213] value=" prettier-ignore "
      childNodes[2]: Text[213,218] value="\n    "
      childNodes[3]: Element[218,254] name="p" name[219,220] content[221,250] startTag[218,221] endTag[250,254]
        childNodes: Text[221,250] value="\n      Test  Test   Test\n    "
      childNodes[4]: Text[254,260] value="\n\n    "
      childNodes[5]: Comment[260,284] value=" prettier-ignore "
      childNodes[6]: Text[284,289] value="\n    "
      childNodes[7]: Element[289,347] name="p" name[290,291] content[314,343] startTag[289,314] endTag[343,347]
        attributes: Attribute[292,313] name="attribute" value="value" name[292,301] value[307,312]
        childNodes: Text[314,343] value="\n      Test  Test   Test\n    "
      childNodes[8]: Text[347,353] value="\n\n    "
      childNodes[9]: Comment[353,377] value=" prettier-ignore "
      childNodes[10]: Text[377,382] value="\n    "
      childNodes[11]: Element[382,478] name="ul" name[383,385] content[393,473] startTag[382,393] endTag[473,478]
        childNodes[0]: Element[393,417] name="li" name[394,396] content[397,405] startTag[393,397] endTag[405,417]
          childNodes: Text[397,405] value=" First  "
        childNodes[1]: Element[417,473] name="li" name[418,420] content[421,463] startTag[417,421] endTag[463,473]
          childNodes[0]: Text[421,427] value="Second"
          childNodes[1]: Element[427,435] name="i" name[428,429] content[430,431] startTag[427,430] endTag[431,435]
            childNodes: Text[430,431] value="1"
          childNodes[2]: Element[435,463] name="div" name[436,439] content[440,457] startTag[435,440] endTag[457,463]
            childNodes: Element[440,457] name="div" name[441,444] content[445,451] startTag[440,445] endTag[451,457]
              childNodes: Text[445,451] value="String"
      childNodes[12]: Text[478,484] value="\n\n    "
      childNodes[13]: Comment[484,508] value=" prettier-ignore "
      childNodes[14]: Text[508,513] value="\n    "
      childNodes[15]: Element[513,534] name="div" name[514,517] content[518,528] startTag[513,518] endTag[528,534]
        childNodes: Text[518,528] value="\n\n\n\n\n\n    "
      childNodes[16]: Text[534,540] value="\n\n    "
      childNodes[17]: Comment[540,564] value=" prettier-ignore "
      childNodes[18]: Text[564,569] value="\n    "
      childNodes[19]: Element[569,659] name="ul" name[570,572] content[573,654] startTag[569,573] endTag[654,659]
        childNodes[0]: Comment[573,587] value="\n      "
        childNodes[1]: Element[587,607] name="li" name[588,590] content[591,602] startTag[587,591] endTag[602,607]
          childNodes: Text[591,602] value="   First   "
        childNodes[2]: Comment[607,621] value="\n      "
        childNodes[3]: Element[621,642] name="li" name[622,624] content[625,637] startTag[621,625] endTag[637,642]
          childNodes: Text[625,637] value="   Second   "
        childNodes[4]: Comment[642,654] value="\n    "
      childNodes[20]: Text[659,665] value="\n\n    "
      childNodes[21]: Comment[665,689] value=" prettier-ignore "
      childNodes[22]: Text[689,694] value="\n    "
      childNodes[23]: Element[694,700] name="br" selfClosing name[695,697] content[700,700] startTag[694,700]
      childNodes[24]: Text[700,719] value="\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html class="no-js" lang="en">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="x-ua-compatible" content="ie=edge" />
    <title>Title</title>
  </head>
  <body>
    <!-- prettier-ignore -->
    <p>
      Test  Test   Test
    </p>

    <!-- prettier-ignore -->
    <p attribute  =  "value">
      Test  Test   Test
    </p>

    <!-- prettier-ignore -->
    <ul
      ><li> First  </li
      ><li>Second<i>1</i><div><div>String</div></div></li
    ></ul>

    <!-- prettier-ignore -->
    <div>





    </div>

    <!-- prettier-ignore -->
    <ul><!--
      --><li>   First   </li><!--
      --><li>   Second   </li><!--
    --></ul>

    <!-- prettier-ignore -->
    <br />
  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><html class=no-js lang=en><head><meta charset=utf-8><meta http-equiv=x-ua-compatible content="ie=edge"><title>Title</title></head><body>
    
    <p>
      Test  Test   Test
    </p>

    
    <p attribute=value>
      Test  Test   Test
    </p>

    
    <ul><li> First  <li>Second<i>1</i><div><div>String</div></div></ul>

    
    <div>





    </div>

    
    <ul><li>   First   <li>   Second   </ul>

    
    <br>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html class="no-js" lang="en">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="x-ua-compatible" content="ie=edge">
    <title>Title</title>
  </head>
  <body>
    <!-- prettier-ignore -->
    <p>
      Test  Test   Test
    </p>

    <!-- prettier-ignore -->
    <p attribute  =  "value">
      Test  Test   Test
    </p>

    <!-- prettier-ignore -->
    <ul
      ><li> First  </li
      ><li>Second<i>1</i><div><div>String</div></div></li
    ></ul>

    <!-- prettier-ignore -->
    <div>





    </div>

    <!-- prettier-ignore -->
    <ul><!--
      --><li>   First   </li><!--
      --><li>   Second   </li><!--
    --></ul>

    <!-- prettier-ignore -->
    <br />
  </body>
</html>

```
