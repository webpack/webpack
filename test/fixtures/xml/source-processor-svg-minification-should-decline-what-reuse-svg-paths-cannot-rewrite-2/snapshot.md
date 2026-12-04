## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,55|48,49|55,56]" attr[57,61|63,66|62,63|66,67]" attr[68,74|76,80|75,76|80,81]" attr[82,92|94,95|93,94|95,96]" open[40,98|41,45|96,97]/ attr[104,105|107,113|106,107|113,114]" attr[115,119|121,124|120,121|124,125]" attr[126,132|134,138|133,134|138,139]" attr[140,150|152,153|151,152|153,154]" open[98,156|99,103|154,155]/ attr[162,163|165,171|164,165|171,172]" attr[173,177|179,182|178,179|182,183]" attr[184,190|192,196|191,192|196,197]" attr[198,210|212,219|211,212|219,220]" open[156,222|157,161|220,221]/ attr[228,229|231,237|230,231|237,238]" attr[239,243|245,248|244,245|248,249]" attr[250,256|258,262|257,258|262,263]" attr[264,276|278,285|277,278|285,286]" open[222,288|223,227|286,287]/ attr[294,295|297,302|296,297|302,303]" attr[304,308|310,313|309,310|313,314]" attr[315,321|323,327|322,323|327,328]" open[288,330|289,293|328,329]/ attr[336,337|339,344|338,339|344,345]" attr[346,350|352,355|351,352|355,356]" attr[357,363|365,369|364,365|369,370]" open[330,372|331,335|370,371]/ attr[378,379|381,387|380,381|387,388]" attr[389,393|395,398|394,395|398,399]" attr[400,406|408,412|407,408|412,413]" attr[414,426|428,431|427,428|431,432]" open[372,434|373,377|432,433]/ attr[440,441|443,449|442,443|449,450]" attr[451,455|457,460|456,457|460,461]" attr[462,468|470,474|469,470|474,475]" attr[476,488|490,493|489,490|493,494]" open[434,496|435,439|494,495]/ close[496,502|498,501] end=502
```

## parses: tree

```
Document[0,502]
  childNodes: Element[0,502] name="svg" name[1,4] content[40,496] startTag[0,40] endTag[496,502]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,98] name="path" selfClosing name[41,45] content[98,98] startTag[40,98]
      attributes[0]: Attribute[46,56] name="d" value="M0 0h1" name[46,47] value[49,55]
      attributes[1]: Attribute[57,67] name="fill" value="red" name[57,61] value[63,66]
      attributes[2]: Attribute[68,81] name="stroke" value="blue" name[68,74] value[76,80]
      attributes[3]: Attribute[82,96] name="pathLength" value="2" name[82,92] value[94,95]
    childNodes[1]: Element[98,156] name="path" selfClosing name[99,103] content[156,156] startTag[98,156]
      attributes[0]: Attribute[104,114] name="d" value="M0 0h1" name[104,105] value[107,113]
      attributes[1]: Attribute[115,125] name="fill" value="red" name[115,119] value[121,124]
      attributes[2]: Attribute[126,139] name="stroke" value="blue" name[126,132] value[134,138]
      attributes[3]: Attribute[140,154] name="pathLength" value="2" name[140,150] value[152,153]
    childNodes[2]: Element[156,222] name="path" selfClosing name[157,161] content[222,222] startTag[156,222]
      attributes[0]: Attribute[162,172] name="d" value="M0 1h1" name[162,163] value[165,171]
      attributes[1]: Attribute[173,183] name="fill" value="red" name[173,177] value[179,182]
      attributes[2]: Attribute[184,197] name="stroke" value="blue" name[184,190] value[192,196]
      attributes[3]: Attribute[198,220] name="stroke-width" value="inherit" name[198,210] value[212,219]
    childNodes[3]: Element[222,288] name="path" selfClosing name[223,227] content[288,288] startTag[222,288]
      attributes[0]: Attribute[228,238] name="d" value="M0 1h1" name[228,229] value[231,237]
      attributes[1]: Attribute[239,249] name="fill" value="red" name[239,243] value[245,248]
      attributes[2]: Attribute[250,263] name="stroke" value="blue" name[250,256] value[258,262]
      attributes[3]: Attribute[264,286] name="stroke-width" value="inherit" name[264,276] value[278,285]
    childNodes[4]: Element[288,330] name="path" selfClosing name[289,293] content[330,330] startTag[288,330]
      attributes[0]: Attribute[294,303] name="d" value="M0 0X" name[294,295] value[297,302]
      attributes[1]: Attribute[304,314] name="fill" value="red" name[304,308] value[310,313]
      attributes[2]: Attribute[315,328] name="stroke" value="blue" name[315,321] value[323,327]
    childNodes[5]: Element[330,372] name="path" selfClosing name[331,335] content[372,372] startTag[330,372]
      attributes[0]: Attribute[336,345] name="d" value="M0 0X" name[336,337] value[339,344]
      attributes[1]: Attribute[346,356] name="fill" value="red" name[346,350] value[352,355]
      attributes[2]: Attribute[357,370] name="stroke" value="blue" name[357,363] value[365,369]
    childNodes[6]: Element[372,434] name="path" selfClosing name[373,377] content[434,434] startTag[372,434]
      attributes[0]: Attribute[378,388] name="d" value="M0 2h1" name[378,379] value[381,387]
      attributes[1]: Attribute[389,399] name="fill" value="red" name[389,393] value[395,398]
      attributes[2]: Attribute[400,413] name="stroke" value="blue" name[400,406] value[408,412]
      attributes[3]: Attribute[414,432] name="stroke-width" value="1e2" name[414,426] value[428,431]
    childNodes[7]: Element[434,496] name="path" selfClosing name[435,439] content[496,496] startTag[434,496]
      attributes[0]: Attribute[440,450] name="d" value="M0 2h1" name[440,441] value[443,449]
      attributes[1]: Attribute[451,461] name="fill" value="red" name[451,455] value[457,460]
      attributes[2]: Attribute[462,475] name="stroke" value="blue" name[462,468] value[470,474]
      attributes[3]: Attribute[476,494] name="stroke-width" value="1e2" name[476,488] value[490,493]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h1" fill="red" stroke="blue" pathLength="2"/><path d="M0 0h1" fill="red" stroke="blue" pathLength="2"/><path d="M0 1h1" fill="red" stroke="blue" stroke-width="inherit"/><path d="M0 1h1" fill="red" stroke="blue" stroke-width="inherit"/><path d="M0 0X" fill="red" stroke="blue"/><path d="M0 0X" fill="red" stroke="blue"/><path d="M0 2h1" fill="red" stroke="blue" stroke-width="1e2"/><path d="M0 2h1" fill="red" stroke="blue" stroke-width="1e2"/></svg>
```
