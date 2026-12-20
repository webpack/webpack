## tokenizes: tokens

```
doctype[0,97|10,14|23,48|51,95] text[97,98] attr[104,109|111,139|110,111|139,140]" open[98,141|99,103] text[141,144] open[144,150|145,149] text[150,155] attr[161,171|173,185|172,173|185,186]" attr[187,194|196,227|195,196|227,228]" open[155,231|156,160|229,230]/ text[231,236] open[236,243|237,242] text[243,255] close[255,263|257,262] text[263,266] close[266,273|268,272] text[273,276] attr[282,287|289,328|288,289|328,329]" open[276,330|277,281] text[330,335] open[335,341|336,338|339,340]/ text[341,346] attr[350,355|357,363|356,357|363,364]" open[346,365|347,349] text[365,382] close[382,387|384,386] text[387,392] open[392,398|393,395|396,397]/ text[398,403] attr[408,413|415,421|414,415|421,422]" open[403,423|404,407] text[423,430] attr[435,438|440,458|439,440|458,459]" attr[460,465|467,470|466,467|470,471]" attr[472,478|480,483|479,480|483,484]" attr[485,488|490,494|489,490|494,495]" attr[496,502|504,506|503,504|506,507]" open[430,510|431,434|508,509]/ text[510,515] close[515,521|517,520] text[521,526] attr[529,534|536,542|535,536|542,543]" attr[544,549|551,565|550,551|565,566]" open[526,567|527,528] text[567,575] open[575,581|576,578|579,580]/ text[581,592] open[592,598|593,595|596,597]/ text[598,608] open[608,614|609,611|612,613]/ text[614,624] close[624,628|626,627] text[628,633] attr[636,641|643,649|642,643|649,650]" open[633,651|634,635] open[651,655|652,654] text[655,661] close[661,666|663,665] close[666,670|668,669] text[670,675] open[675,681|676,678|679,680]/ text[681,686] open[686,692|687,689|690,691]/ text[692,695] close[695,702|697,701] text[702,703] close[703,710|705,709] text[710,711] end=711
```

## parses: tree

```
Document[0,711]
  childNodes[0]: Doctype[0,97] name="html" publicId[23,48] systemId[51,95]
  childNodes[1]: Element[98,711] name="html" name[99,103] content[141,711] startTag[98,141]
    attributes: Attribute[104,140] name="xmlns" value="http://www.w3.org/1999/xhtml" name[104,109] value[111,139]
    childNodes[0]: Element[144,266] name="head" name[145,149] content[150,266] startTag[144,150]
      childNodes[0]: Text[150,155] value="\n    "
      childNodes[1]: Element[155,231] name="meta" selfClosing name[156,160] content[231,231] startTag[155,231]
        attributes[0]: Attribute[161,186] name="http-equiv" value="Content-Type" name[161,171] value[173,185]
        attributes[1]: Attribute[187,228] name="content" value="text/html; charset=windows-1251" name[187,194] value[196,227]
      childNodes[2]: Text[231,236] value="\n    "
      childNodes[3]: Element[236,263] name="title" name[237,242] content[243,255] startTag[236,243] endTag[255,263]
        childNodes: Text[243,255] value="XHTML markup"
      childNodes[4]: Text[263,266] value="\n  "
    childNodes[1]: Text[273,276] value="\n  "
    childNodes[2]: Element[276,711] name="body" name[277,281] content[330,711] startTag[276,330]
      attributes: Attribute[282,329] name="style" value="background-color:#ffffcc; color:#008800" name[282,287] value[289,328]
      childNodes[0]: Text[330,335] value="\n    "
      childNodes[1]: Element[335,341] name="br" selfClosing name[336,338] content[341,341] startTag[335,341]
      childNodes[2]: Text[341,346] value="\n    "
      childNodes[3]: Element[346,387] name="h2" name[347,349] content[365,382] startTag[346,365] endTag[382,387]
        attributes: Attribute[350,364] name="align" value="center" name[350,355] value[357,363]
        childNodes: Text[365,382] value="Sample XHTML page"
      childNodes[4]: Text[387,392] value="\n    "
      childNodes[5]: Element[392,398] name="br" selfClosing name[393,395] content[398,398] startTag[392,398]
      childNodes[6]: Text[398,403] value="\n    "
      childNodes[7]: Element[403,521] name="div" name[404,407] content[423,515] startTag[403,423] endTag[515,521]
        attributes: Attribute[408,422] name="align" value="center" name[408,413] value[415,421]
        childNodes[0]: Text[423,430] value="\n      "
        childNodes[1]: Element[430,510] name="img" selfClosing name[431,434] content[510,510] startTag[430,510]
          attributes[0]: Attribute[435,459] name="src" value="../images/bee3.jpg" name[435,438] value[440,458]
          attributes[1]: Attribute[460,471] name="width" value="400" name[460,465] value[467,470]
          attributes[2]: Attribute[472,484] name="height" value="250" name[472,478] value[480,483]
          attributes[3]: Attribute[485,495] name="alt" value="Beep" name[485,488] value[490,494]
          attributes[4]: Attribute[496,507] name="vspace" value="20" name[496,502] value[504,506]
        childNodes[2]: Text[510,515] value="\n    "
      childNodes[8]: Text[521,526] value="\n    "
      childNodes[9]: Element[526,628] name="p" name[527,528] content[567,624] startTag[526,567] endTag[624,628]
        attributes[0]: Attribute[529,543] name="align" value="center" name[529,534] value[536,542]
        attributes[1]: Attribute[544,566] name="style" value="font-size:17px" name[544,549] value[551,565]
        childNodes[0]: Text[567,575] value="Bar Foo,"
        childNodes[1]: Element[575,581] name="br" selfClosing name[576,578] content[581,581] startTag[575,581]
        childNodes[2]: Text[581,592] value="\n      Foo,"
        childNodes[3]: Element[592,598] name="br" selfClosing name[593,595] content[598,598] startTag[592,598]
        childNodes[4]: Text[598,608] value="\n      Bar"
        childNodes[5]: Element[608,614] name="br" selfClosing name[609,611] content[614,614] startTag[608,614]
        childNodes[6]: Text[614,624] value="\n      Foo"
      childNodes[10]: Text[628,633] value="\n    "
      childNodes[11]: Element[633,670] name="p" name[634,635] content[651,666] startTag[633,651] endTag[666,670]
        attributes: Attribute[636,650] name="align" value="center" name[636,641] value[643,649]
        childNodes: Element[651,666] name="em" name[652,654] content[655,661] startTag[651,655] endTag[661,666]
          childNodes: Text[655,661] value="String"
      childNodes[12]: Text[670,675] value="\n    "
      childNodes[13]: Element[675,681] name="br" selfClosing name[676,678] content[681,681] startTag[675,681]
      childNodes[14]: Text[681,686] value="\n    "
      childNodes[15]: Element[686,692] name="hr" selfClosing name[687,689] content[692,692] startTag[686,692]
      childNodes[16]: Text[692,711] value="\n  \n\n"
```

## parses: errors

```
warning[0,97]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=windows-1251" />
    <title>XHTML markup</title>
  </head>
  <body style="background-color:#ffffcc; color:#008800">
    <br />
    <h2 align="center">Sample XHTML page</h2>
    <br />
    <div align="center">
      <img
        src="../images/bee3.jpg"
        width="400"
        height="250"
        alt="Beep"
        vspace="20"
      />
    </div>
    <p align="center" style="font-size:17px">Bar Foo,<br />
      Foo,<br />
      Bar<br />
      Foo</p>
    <p align="center"><em>String</em></p>
    <br />
    <hr />
  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd"><html xmlns=http://www.w3.org/1999/xhtml><head><meta http-equiv=Content-Type content="text/html; charset=windows-1251"><title>XHTML markup</title></head><body style="background-color:#ffffcc; color:#008800">
    <br>
    <h2 align=center>Sample XHTML page</h2>
    <br>
    <div align=center>
      <img src=../images/bee3.jpg width=400 height=250 alt=Beep vspace=20>
    </div>
    <p align=center style=font-size:17px>Bar Foo,<br>
      Foo,<br>
      Bar<br>
      Foo</p>
    <p align=center><em>String</em></p>
    <br>
    <hr>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
  <head>
    <meta http-equiv="Content-Type" content="text/html; charset=windows-1251" />
    <title>XHTML markup</title>
  </head>
  <body style="background-color:#ffffcc; color:#008800">
    <br />
    <h2 align="center">Sample XHTML page</h2>
    <br />
    <div align="center">
      <img src="../images/bee3.jpg" width="400" height="250" alt="Beep" vspace="20" />
    </div>
    <p align="center" style="font-size:17px">Bar Foo,<br />
      Foo,<br />
      Bar<br />
      Foo</p>
    <p align="center"><em>String</em></p>
    <br />
    <hr />
  </body>
</html>

```
