## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,43] attr[48,53|55,81|54,55|81,82]" open[43,85|44,47] text[85,94] comment[94,144|98,141|94,98]<!-- text[144,151] attr[157,162|164,167|163,164|167,168]" attr[169,175|177,180|176,177|180,181]" open[151,183|152,156|181,182]/ text[183,188] attr[194,199|201,204|200,201|204,205]" attr[206,212|214,217|213,214|217,218]" open[188,220|189,193|218,219]/ text[220,223] attr[229,234|236,239|235,236|239,240]" attr[241,247|249,252|248,249|252,253]" open[223,255|224,228|253,254]/ text[255,273] attr[279,284|286,289|285,286|289,290]" attr[291,297|299,302|298,299|302,303]" open[273,305|274,278|303,304]/ text[305,323] attr[329,334|336,339|335,336|339,340]" attr[341,347|349,352|348,349|352,353]" open[323,355|324,328|353,354]/ text[355,359] attr[365,370|372,375|371,372|375,376]" attr[377,383|385,388|384,385|388,389]" open[359,391|360,364|389,390]/ text[391,425] comment[425,550|429,547|425,429]<!-- text[550,556] attr[562,567|569,572|568,569|572,573]" attr[574,580|582,585|581,582|585,586]" open[556,588|557,561|586,587]/ attr[594,599|601,604|600,601|604,605]" attr[606,612|614,617|613,614|617,618]" open[588,620|589,593|618,619]/ text[620,623] attr[629,634|636,639|635,636|639,640]" attr[641,647|649,652|648,649|652,653]" open[623,655|624,628|653,654]/ text[655,661] attr[667,672|674,677|673,674|677,678]" attr[679,685|687,690|686,687|690,691]" open[661,693|662,666|691,692]/ text[693,694] attr[700,705|707,710|706,707|710,711]" attr[712,718|720,723|719,720|723,724]" open[694,726|695,699|724,725]/ text[726,729] attr[735,740|742,745|741,742|745,746]" attr[747,753|755,758|754,755|758,759]" open[729,761|730,734|759,760]/ text[761,778] attr[784,789|791,794|790,791|794,795]" attr[796,802|804,807|803,804|807,808]" open[778,810|779,783|808,809]/ text[810,815] attr[821,826|828,831|827,828|831,832]" attr[833,839|841,844|840,841|844,845]" open[815,847|816,820|845,846]/ text[847,854] close[854,860|856,859] text[860,868] comment[868,889|872,886|868,872]<!-- end=889
```

## parses: tree

```
Document[0,889]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[43,860] name="svg" name[44,47] content[85,854] startTag[43,85] endTag[854,860]
    attributes: Attribute[48,82] name="xmlns" value="http://www.w3.org/2000/svg" name[48,53] value[55,81]
    childNodes[0]: Text[85,94] value="\n\n\n\n     "
    childNodes[1]: Comment[94,144] value=" this file has pretty messed up formatting "
    childNodes[2]: Text[144,151] value="       "
    childNodes[3]: Element[151,183] name="rect" selfClosing name[152,156] content[183,183] startTag[151,183]
      attributes[0]: Attribute[157,168] name="width" value="100" name[157,162] value[164,167]
      attributes[1]: Attribute[169,181] name="height" value="100" name[169,175] value[177,180]
    childNodes[4]: Text[183,188] value="\t\n  \n"
    childNodes[5]: Element[188,220] name="rect" selfClosing name[189,193] content[220,220] startTag[188,220]
      attributes[0]: Attribute[194,205] name="width" value="100" name[194,199] value[201,204]
      attributes[1]: Attribute[206,218] name="height" value="100" name[206,212] value[214,217]
    childNodes[6]: Text[220,223] value="\n  "
    childNodes[7]: Element[223,255] name="rect" selfClosing name[224,228] content[255,255] startTag[223,255]
      attributes[0]: Attribute[229,240] name="width" value="100" name[229,234] value[236,239]
      attributes[1]: Attribute[241,253] name="height" value="100" name[241,247] value[249,252]
    childNodes[8]: Text[255,273] value="\n  \n  \n \t\n  \n  \n  "
    childNodes[9]: Element[273,305] name="rect" selfClosing name[274,278] content[305,305] startTag[273,305]
      attributes[0]: Attribute[279,290] name="width" value="100" name[279,284] value[286,289]
      attributes[1]: Attribute[291,303] name="height" value="100" name[291,297] value[299,302]
    childNodes[10]: Text[305,323] value="\n                 "
    childNodes[11]: Element[323,355] name="rect" selfClosing name[324,328] content[355,355] startTag[323,355]
      attributes[0]: Attribute[329,340] name="width" value="100" name[329,334] value[336,339]
      attributes[1]: Attribute[341,353] name="height" value="100" name[341,347] value[349,352]
    childNodes[12]: Text[355,359] value="\t\n  "
    childNodes[13]: Element[359,391] name="rect" selfClosing name[360,364] content[391,391] startTag[359,391]
      attributes[0]: Attribute[365,376] name="width" value="100" name[365,370] value[372,375]
      attributes[1]: Attribute[377,389] name="height" value="100" name[377,383] value[385,388]
    childNodes[14]: Text[391,425] value="            \n  \n  \n  \n  \n  \n  \n  "
    childNodes[15]: Comment[425,550] value=" we have mixed newline\n  characters, carriage returns\n  and both of them\n  as well as tabs \t   \t\tand spaces        \n  "
    childNodes[16]: Text[550,556] value="\n  \n  "
    childNodes[17]: Element[556,588] name="rect" selfClosing name[557,561] content[588,588] startTag[556,588]
      attributes[0]: Attribute[562,573] name="width" value="100" name[562,567] value[569,572]
      attributes[1]: Attribute[574,586] name="height" value="100" name[574,580] value[582,585]
    childNodes[18]: Element[588,620] name="rect" selfClosing name[589,593] content[620,620] startTag[588,620]
      attributes[0]: Attribute[594,605] name="width" value="100" name[594,599] value[601,604]
      attributes[1]: Attribute[606,618] name="height" value="100" name[606,612] value[614,617]
    childNodes[19]: Text[620,623] value="   "
    childNodes[20]: Element[623,655] name="rect" selfClosing name[624,628] content[655,655] startTag[623,655]
      attributes[0]: Attribute[629,640] name="width" value="100" name[629,634] value[636,639]
      attributes[1]: Attribute[641,653] name="height" value="100" name[641,647] value[649,652]
    childNodes[21]: Text[655,661] value="\n  \n  "
    childNodes[22]: Element[661,693] name="rect" selfClosing name[662,666] content[693,693] startTag[661,693]
      attributes[0]: Attribute[667,678] name="width" value="100" name[667,672] value[674,677]
      attributes[1]: Attribute[679,691] name="height" value="100" name[679,685] value[687,690]
    childNodes[23]: Text[693,694] value="\n"
    childNodes[24]: Element[694,726] name="rect" selfClosing name[695,699] content[726,726] startTag[694,726]
      attributes[0]: Attribute[700,711] name="width" value="100" name[700,705] value[707,710]
      attributes[1]: Attribute[712,724] name="height" value="100" name[712,718] value[720,723]
    childNodes[25]: Text[726,729] value="   "
    childNodes[26]: Element[729,761] name="rect" selfClosing name[730,734] content[761,761] startTag[729,761]
      attributes[0]: Attribute[735,746] name="width" value="100" name[735,740] value[742,745]
      attributes[1]: Attribute[747,759] name="height" value="100" name[747,753] value[755,758]
    childNodes[27]: Text[761,778] value="\n  \n\t\n  \n\t\t\n  \n  "
    childNodes[28]: Element[778,810] name="rect" selfClosing name[779,783] content[810,810] startTag[778,810]
      attributes[0]: Attribute[784,795] name="width" value="100" name[784,789] value[791,794]
      attributes[1]: Attribute[796,808] name="height" value="100" name[796,802] value[804,807]
    childNodes[29]: Text[810,815] value="\t\t  \t"
    childNodes[30]: Element[815,847] name="rect" selfClosing name[816,820] content[847,847] startTag[815,847]
      attributes[0]: Attribute[821,832] name="width" value="100" name[821,826] value[828,831]
      attributes[1]: Attribute[833,845] name="height" value="100" name[833,839] value[841,844]
    childNodes[31]: Text[847,854] value="\n  \n  \n"
  childNodes[2]: Comment[868,889] value=" OMG, really? "
```

## prints {"mode":"beautify"}: code

```
"<?xml version=\"1.0\" encoding=\"UTF-8\"?><svg xmlns=\"http://www.w3.org/2000/svg\">\n\n\n\n     <!-- this file has pretty messed up formatting -->       <rect width=\"100\" height=\"100\"/>\t\n  \r<rect width=\"100\" height=\"100\"/>\n  <rect width=\"100\" height=\"100\"/>\n  \n  \n \t\n  \n  \n  <rect width=\"100\" height=\"100\"/>\n                 <rect width=\"100\" height=\"100\"/>\t\n  <rect width=\"100\" height=\"100\"/>            \n  \n  \n  \r\n  \n  \n  \n  <!-- we have mixed newline\n  characters, carriage returns\r  and both of them\n  as well as tabs \t   \t\tand spaces        \n  -->\n  \n  <rect width=\"100\" height=\"100\"/><rect width=\"100\" height=\"100\"/>   <rect width=\"100\" height=\"100\"/>\n  \n  <rect width=\"100\" height=\"100\"/>\r<rect width=\"100\" height=\"100\"/>   <rect width=\"100\" height=\"100\"/>\n  \n\t\n  \n\t\t\n  \n  <rect width=\"100\" height=\"100\"/>\t\t  \t<rect width=\"100\" height=\"100\"/>\n  \n  \n</svg><!-- OMG, really? -->"
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">



            <rect width="100" height="100"/>	
  
<rect width="100" height="100"/>
  <rect width="100" height="100"/>
  
  
 	
  
  
  <rect width="100" height="100"/>
                 <rect width="100" height="100"/>	
  <rect width="100" height="100"/>            
  
  
  
  
  
  
  
  
  <rect width="100" height="100"/><rect width="100" height="100"/>   <rect width="100" height="100"/>
  
  <rect width="100" height="100"/>
<rect width="100" height="100"/>   <rect width="100" height="100"/>
  
	
  
		
  
  <rect width="100" height="100"/>		  	<rect width="100" height="100"/>
  
  
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/><path d="M0 0h100v100H0"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">



            <rect width="100" height="100"/>	
  
<rect width="100" height="100"/>
  <rect width="100" height="100"/>
  
  
 	
  
  
  <rect width="100" height="100"/>
                 <rect width="100" height="100"/>	
  <rect width="100" height="100"/>            
  
  
  
  
  
  
  
  
  <rect width="100" height="100"/><rect width="100" height="100"/>   <rect width="100" height="100"/>
  
  <rect width="100" height="100"/>
<rect width="100" height="100"/>   <rect width="100" height="100"/>
  
	
  
		
  
  <rect width="100" height="100"/>		  	<rect width="100" height="100"/>
  
  
</svg>
```

## prints {"mode":"copy"}: code

```
"<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n\n\t\n\n<svg xmlns=\"http://www.w3.org/2000/svg\"\n\n>\n\n\n\n     <!-- this file has pretty messed up formatting -->       <rect width=\"100\" height=\"100\"/>\t\n  \r<rect width=\"100\" height=\"100\"/>\n  <rect width=\"100\" height=\"100\"/>\n  \n  \n \t\n  \n  \n  <rect width=\"100\" height=\"100\"/>\n                 <rect width=\"100\" height=\"100\"/>\t\n  <rect width=\"100\" height=\"100\"/>            \n  \n  \n  \r\n  \n  \n  \n  <!-- we have mixed newline\n  characters, carriage returns\r  and both of them\n  as well as tabs \t   \t\tand spaces        \n  -->\n  \n  <rect width=\"100\" height=\"100\"/><rect width=\"100\" height=\"100\"/>   <rect width=\"100\" height=\"100\"/>\n  \n  <rect width=\"100\" height=\"100\"/>\r<rect width=\"100\" height=\"100\"/>   <rect width=\"100\" height=\"100\"/>\n  \n\t\n  \n\t\t\n  \n  <rect width=\"100\" height=\"100\"/>\t\t  \t<rect width=\"100\" height=\"100\"/>\n  \n  \n</svg>\n\n\n\r\r\n\n\n<!-- OMG, really? -->"
```
