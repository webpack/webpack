## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,98] attr[104,106|108,116|107,108|116,117]" open[98,118|99,103] text[118,123] attr[139,141|143,155|142,143|155,156]" open[123,157|124,138] text[157,164] attr[170,175|177,195|176,177|195,196]" attr[197,203|205,206|204,205|206,207]" open[164,209|165,169|207,208]/ text[209,216] attr[222,227|229,247|228,229|247,248]" attr[249,255|257,263|256,257|263,264]" open[216,266|217,221|264,265]/ text[266,273] attr[279,284|286,304|285,286|304,305]" attr[306,312|314,320|313,314|320,321]" open[273,323|274,278|321,322]/ text[323,330] attr[336,341|343,361|342,343|361,362]" attr[363,369|371,372|370,371|372,373]" open[330,375|331,335|373,374]/ text[375,380] close[380,397|382,396] text[397,402] attr[410,412|414,417|413,414|417,418]" attr[419,420|422,426|421,422|426,427]" attr[428,429|431,434|430,431|434,435]" attr[436,441|443,446|442,443|446,447]" attr[448,454|456,459|455,456|459,460]" open[402,461|403,409] text[461,468] attr[484,496|498,499|497,498|499,500]" open[468,502|469,483|500,501]/ text[502,509] attr[524,530|532,573|531,532|573,574]" open[509,576|510,523|574,575]/ text[576,581] close[581,590|583,589] text[590,595] attr[604,606|608,619|607,608|619,620]" open[595,621|596,603] text[621,630] attr[636,637|639,640|638,639|640,641]" attr[642,643|645,646|644,645|646,647]" attr[648,653|655,657|654,655|657,658]" attr[659,665|667,669|666,667|669,670]" attr[671,676|678,688|677,678|688,689]" open[630,691|631,635|689,690]/ text[691,696] close[696,706|698,705] text[706,711] attr[719,721|723,733|722,723|733,734]" open[711,735|712,718] text[735,744] attr[750,751|753,754|752,753|754,755]" attr[756,757|759,760|758,759|760,761]" attr[762,767|769,771|768,769|771,772]" attr[773,779|781,783|780,781|783,784]" attr[785,790|792,802|791,792|802,803]" open[744,805|745,749|803,804]/ text[805,810] close[810,819|812,818] text[819,822] close[822,829|824,828] text[829,830] close[830,836|832,835] text[836,837] end=837
```

## parses: tree

```
Document[0,837]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,836] name="svg" name[56,59] content[95,830] startTag[55,95] endTag[830,836]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,98] value="\n  "
    childNodes[1]: Element[98,829] name="defs" name[99,103] content[118,822] startTag[98,118] endTag[822,829]
      attributes: Attribute[104,117] name="id" value="defs_one" name[104,106] value[108,116]
      childNodes[0]: Text[118,123] value="\n    "
      childNodes[1]: Element[123,397] name="linearGradient" name[124,138] content[157,380] startTag[123,157] endTag[380,397]
        attributes: Attribute[139,156] name="id" value="testgradient" name[139,141] value[143,155]
        childNodes[0]: Text[157,164] value="\n      "
        childNodes[1]: Element[164,209] name="stop" selfClosing name[165,169] content[209,209] startTag[164,209]
          attributes[0]: Attribute[170,196] name="style" value="stop-color:#e4ff01" name[170,175] value[177,195]
          attributes[1]: Attribute[197,207] name="offset" value="0" name[197,203] value[205,206]
        childNodes[2]: Text[209,216] value="\n      "
        childNodes[3]: Element[216,266] name="stop" selfClosing name[217,221] content[266,266] startTag[216,266]
          attributes[0]: Attribute[222,248] name="style" value="stop-color:#befb00" name[222,227] value[229,247]
          attributes[1]: Attribute[249,264] name="offset" value=".36267" name[249,255] value[257,263]
        childNodes[4]: Text[266,273] value="\n      "
        childNodes[5]: Element[273,323] name="stop" selfClosing name[274,278] content[323,323] startTag[273,323]
          attributes[0]: Attribute[279,305] name="style" value="stop-color:#216908" name[279,284] value[286,304]
          attributes[1]: Attribute[306,321] name="offset" value=".78168" name[306,312] value[314,320]
        childNodes[6]: Text[323,330] value="\n      "
        childNodes[7]: Element[330,375] name="stop" selfClosing name[331,335] content[375,375] startTag[330,375]
          attributes[0]: Attribute[336,362] name="style" value="stop-color:#0a2002" name[336,341] value[343,361]
          attributes[1]: Attribute[363,373] name="offset" value="1" name[363,369] value[371,372]
        childNodes[8]: Text[375,380] value="\n    "
      childNodes[2]: Text[397,402] value="\n    "
      childNodes[3]: Element[402,590] name="filter" name[403,409] content[461,581] startTag[402,461] endTag[581,590]
        attributes[0]: Attribute[410,418] name="id" value="CDS" name[410,412] value[414,417]
        attributes[1]: Attribute[419,427] name="x" value="-0.2" name[419,420] value[422,426]
        attributes[2]: Attribute[428,435] name="y" value="0.2" name[428,429] value[431,434]
        attributes[3]: Attribute[436,447] name="width" value="1.4" name[436,441] value[443,446]
        attributes[4]: Attribute[448,460] name="height" value="1.4" name[448,454] value[456,459]
        childNodes[0]: Text[461,468] value="\n      "
        childNodes[1]: Element[468,502] name="feGaussianBlur" selfClosing name[469,483] content[502,502] startTag[468,502]
          attributes: Attribute[484,500] name="stdDeviation" value="8" name[484,496] value[498,499]
        childNodes[2]: Text[502,509] value="\n      "
        childNodes[3]: Element[509,576] name="feColorMatrix" selfClosing name[510,523] content[576,576] startTag[509,576]
          attributes: Attribute[524,574] name="values" value="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.6 0" name[524,530] value[532,573]
        childNodes[4]: Text[576,581] value="\n    "
      childNodes[4]: Text[590,595] value="\n    "
      childNodes[5]: Element[595,706] name="pattern" name[596,603] content[621,696] startTag[595,621] endTag[696,706]
        attributes: Attribute[604,620] name="id" value="testpattern" name[604,606] value[608,619]
        childNodes[0]: Text[621,630] value="\n        "
        childNodes[1]: Element[630,691] name="rect" selfClosing name[631,635] content[691,691] startTag[630,691]
          attributes[0]: Attribute[636,641] name="x" value="0" name[636,637] value[639,640]
          attributes[1]: Attribute[642,647] name="y" value="0" name[642,643] value[645,646]
          attributes[2]: Attribute[648,658] name="width" value="10" name[648,653] value[655,657]
          attributes[3]: Attribute[659,670] name="height" value="10" name[659,665] value[667,669]
          attributes[4]: Attribute[671,689] name="style" value="fill:#f00;" name[671,676] value[678,688]
        childNodes[2]: Text[691,696] value="\n    "
      childNodes[6]: Text[706,711] value="\n    "
      childNodes[7]: Element[711,819] name="symbol" name[712,718] content[735,810] startTag[711,735] endTag[810,819]
        attributes: Attribute[719,734] name="id" value="testsymbol" name[719,721] value[723,733]
        childNodes[0]: Text[735,744] value="\n        "
        childNodes[1]: Element[744,805] name="rect" selfClosing name[745,749] content[805,805] startTag[744,805]
          attributes[0]: Attribute[750,755] name="x" value="0" name[750,751] value[753,754]
          attributes[1]: Attribute[756,761] name="y" value="0" name[756,757] value[759,760]
          attributes[2]: Attribute[762,772] name="width" value="10" name[762,767] value[769,771]
          attributes[3]: Attribute[773,784] name="height" value="10" name[773,779] value[781,783]
          attributes[4]: Attribute[785,803] name="style" value="fill:#0f0;" name[785,790] value[792,802]
        childNodes[2]: Text[805,810] value="\n    "
      childNodes[8]: Text[819,822] value="\n  "
    childNodes[2]: Text[829,830] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
  <defs id="defs_one">
    <linearGradient id="testgradient">
      <stop style="stop-color:#e4ff01" offset="0"/>
      <stop style="stop-color:#befb00" offset=".36267"/>
      <stop style="stop-color:#216908" offset=".78168"/>
      <stop style="stop-color:#0a2002" offset="1"/>
    </linearGradient>
    <filter id="CDS" x="-0.2" y="0.2" width="1.4" height="1.4">
      <feGaussianBlur stdDeviation="8"/>
      <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.6 0"/>
    </filter>
    <pattern id="testpattern">
        <rect x="0" y="0" width="10" height="10" style="fill:#f00;"/>
    </pattern>
    <symbol id="testsymbol">
        <rect x="0" y="0" width="10" height="10" style="fill:#0f0;"/>
    </symbol>
  </defs>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <defs id="defs_one">
    <linearGradient id="testgradient">
      <stop style="stop-color:#e4ff01" offset="0"/>
      <stop style="stop-color:#befb00" offset=".36267"/>
      <stop style="stop-color:#216908" offset=".78168"/>
      <stop style="stop-color:#0a2002" offset="1"/>
    </linearGradient>
    <filter id="CDS" x="-0.2" y="0.2" width="1.4" height="1.4">
      <feGaussianBlur stdDeviation="8"/>
      <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.6 0"/>
    </filter>
    <pattern id="testpattern">
        <rect x="0" y="0" width="10" height="10" style="fill:#f00;"/>
    </pattern>
    <symbol id="testsymbol">
        <rect x="0" y="0" width="10" height="10" style="fill:#0f0;"/>
    </symbol>
  </defs>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <defs id="defs_one">
    <linearGradient id="testgradient">
      <stop style="stop-color:#e4ff01" offset="0"/>
      <stop style="stop-color:#befb00" offset=".36267"/>
      <stop style="stop-color:#216908" offset=".78168"/>
      <stop style="stop-color:#0a2002" offset="1"/>
    </linearGradient>
    <filter id="CDS" x="-0.2" y="0.2" width="1.4" height="1.4">
      <feGaussianBlur stdDeviation="8"/>
      <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.6 0"/>
    </filter>
    <pattern id="testpattern">
        <rect x="0" y="0" width="10" height="10" style="fill:red"/>
    </pattern>
    <symbol id="testsymbol">
        <rect x="0" y="0" width="10" height="10" style="fill:#0f0"/>
    </symbol>
  </defs>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs id="defs_one"><linearGradient id="testgradient"><stop offset="0" style="stop-color:#e4ff01"/><stop offset=".36267" style="stop-color:#befb00"/><stop offset=".78168" style="stop-color:#216908"/><stop offset="1" style="stop-color:#0a2002"/></linearGradient><filter id="CDS" height="1.4" width="1.4" x="-.2" y=".2"><feGaussianBlur stdDeviation="8"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 .6 0"/></filter><pattern id="testpattern"><path d="M0 0H10V10H0z" fill="#f00"/></pattern><symbol id="testsymbol"><path d="M0 0H10V10H0z" fill="#0f0"/></symbol></defs></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
  <defs id="defs_one">
    <linearGradient id="testgradient">
      <stop style="stop-color:#e4ff01" offset="0"/>
      <stop style="stop-color:#befb00" offset=".36267"/>
      <stop style="stop-color:#216908" offset=".78168"/>
      <stop style="stop-color:#0a2002" offset="1"/>
    </linearGradient>
    <filter id="CDS" x="-0.2" y="0.2" width="1.4" height="1.4">
      <feGaussianBlur stdDeviation="8"/>
      <feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 0.6 0"/>
    </filter>
    <pattern id="testpattern">
        <rect x="0" y="0" width="10" height="10" style="fill:#f00;"/>
    </pattern>
    <symbol id="testsymbol">
        <rect x="0" y="0" width="10" height="10" style="fill:#0f0;"/>
    </symbol>
  </defs>
</svg>

```
