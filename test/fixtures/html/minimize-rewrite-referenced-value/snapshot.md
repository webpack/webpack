## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] attr[29,33|34,42] attr[43,50|52,262|51,52|262,263]" open[23,264|24,28] text[264,265] attr[271,274|275,282] attr[283,285|286,291] attr[292,303|305,437|304,305|437,438]" open[265,439|266,270] text[439,440] close[440,447|442,446] text[447,448] open[448,454|449,453] text[454,455] attr[460,463|465,472|464,465|472,473]" attr[474,477|478,479] attr[480,486|488,644|487,488|644,645]" open[455,646|456,459] text[646,647] attr[654,658|660,684|659,660|684,685]" open[647,686|648,653] text[686,687] attr[694,698|700,708|699,700|708,709]" attr[710,717|719,761|718,719|761,762]" open[687,763|688,693] text[763,764] attr[772,780|782,830|781,782|830,831]" open[764,832|765,771] text[832,833] close[833,842|835,841] text[842,843] attr[846,850|852,918|851,852|918,919]" open[843,920|844,845] text[920,930] close[930,934|932,933] text[934,935] attr[938,942|944,950|943,944|950,951]" open[935,952|936,937] text[952,996] close[996,1000|998,999] text[1000,1001] close[1001,1008|1003,1007] text[1008,1009] close[1009,1016|1011,1015] text[1016,1017] end=1017
```

## parses: tree

```
Document[0,1017]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[16,440] name="head" name[17,21] content[22,440] startTag[16,22]
      childNodes[0]: Text[22,23] value="\n"
      childNodes[1]: Element[23,264] name="meta" selfClosing name[24,28] content[264,264] startTag[23,264]
        attributes[0]: Attribute[29,42] name="name" value="viewport" name[29,33] value[34,42]
        attributes[1]: Attribute[43,263] name="content" value="width=device-width, initial-scale=1" name[43,50] value[52,262]
      childNodes[2]: Text[264,265] value="\n"
      childNodes[3]: Element[265,439] name="link" selfClosing name[266,270] content[439,439] startTag[265,439]
        attributes[0]: Attribute[271,282] name="rel" value="preload" name[271,274] value[275,282]
        attributes[1]: Attribute[283,291] name="as" value="image" name[283,285] value[286,291]
        attributes[2]: Attribute[292,438] name="imagesrcset" value="./a.png 1x, ./b.png 2x" name[292,303] value[305,437]
      childNodes[4]: Text[439,440] value="\n"
    childNodes[1]: Text[447,448] value="\n"
    childNodes[2]: Element[448,1017] name="body" name[449,453] content[454,1017] startTag[448,454]
      childNodes[0]: Text[454,455] value="\n"
      childNodes[1]: Element[455,646] name="img" selfClosing name[456,459] content[646,646] startTag[455,646]
        attributes[0]: Attribute[460,473] name="src" value="./a.png" name[460,463] value[465,472]
        attributes[1]: Attribute[474,479] name="alt" value="x" name[474,477] value[478,479]
        attributes[2]: Attribute[480,645] name="srcset" value="./a.png 200w, ./b.png 400w" name[480,486] value[488,644]
      childNodes[2]: Text[646,647] value="\n"
      childNodes[3]: Element[647,686] name="input" selfClosing name[648,653] content[686,686] startTag[647,686]
        attributes: Attribute[654,685] name="type" value="TEXT" name[654,658] value[660,684]
      childNodes[4]: Text[686,687] value="\n"
      childNodes[5]: Element[687,763] name="input" selfClosing name[688,693] content[763,763] startTag[687,763]
        attributes[0]: Attribute[694,709] name="type" value="checkbox" name[694,698] value[700,708]
        attributes[1]: Attribute[710,762] name="checked" value="checked" name[710,717] value[719,761]
      childNodes[6]: Text[763,764] value="\n"
      childNodes[7]: Element[764,842] name="option" name[765,771] content[832,833] startTag[764,832] endTag[833,842]
        attributes: Attribute[772,831] name="selected" value="SELECTED" name[772,780] value[782,830]
        childNodes: Text[832,833] value="o"
      childNodes[8]: Text[842,843] value="\n"
      childNodes[9]: Element[843,934] name="a" name[844,845] content[920,930] startTag[843,920] endTag[930,934]
        attributes: Attribute[846,919] name="href" value="  ./a.png  " name[846,850] value[852,918]
        childNodes: Text[920,930] value="padded url"
      childNodes[10]: Text[934,935] value="\n"
      childNodes[11]: Element[935,1000] name="a" name[936,937] content[952,996] startTag[935,952] endTag[996,1000]
        attributes: Attribute[938,951] name="href" value=" &x&y " name[938,942] value[944,950]
        childNodes: Text[952,996] value="padded url that needs no quotes once trimmed"
      childNodes[12]: Text[1000,1017] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<head>
<meta
    name="viewport"
    content="&#x77;&#x69;&#x64;&#x74;&#x68;&#x3d;&#x64;&#x65;&#x76;&#x69;&#x63;&#x65;&#x2d;&#x77;&#x69;&#x64;&#x74;&#x68;&#x2c;&#x20;&#x69;&#x6e;&#x69;&#x74;&#x69;&#x61;&#x6c;&#x2d;&#x73;&#x63;&#x61;&#x6c;&#x65;&#x3d;&#x31;"
  />
<link
    rel="preload"
    as="image"
    imagesrcset="
      &#x2e;&#x2f;&#x61;&#x2e;&#x70;&#x6e;&#x67;&#x20;&#x31;&#x78;&#x2c;&#x20;&#x2e;&#x2f;&#x62;&#x2e;&#x70;&#x6e;&#x67;&#x20;&#x32;&#x78;
    "
  />
</head>
<body>
<img
    src="./a.png"
    alt="x"
    srcset="
      &#x2e;&#x2f;&#x61;&#x2e;&#x70;&#x6e;&#x67;&#x20;&#x32;&#x30;&#x30;&#x77;&#x2c;&#x20;&#x2e;&#x2f;&#x62;&#x2e;&#x70;&#x6e;&#x67;&#x20;&#x34;&#x30;&#x30;&#x77;
    "
  />
<input type="&#x54;&#x45;&#x58;&#x54;" />
<input type="checkbox" checked="&#x63;&#x68;&#x65;&#x63;&#x6b;&#x65;&#x64;" />
<option selected="&#x53;&#x45;&#x4c;&#x45;&#x43;&#x54;&#x45;&#x44;">o</option>
<a href="&#x20;&#x20;&#x2e;&#x2f;&#x61;&#x2e;&#x70;&#x6e;&#x67;&#x20;&#x20;"
    >padded url</a
  >
<a href=" &x&y ">padded url that needs no quotes once trimmed</a>


</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta name=viewport content="width=device-width,initial-scale=1"><link rel=preload as=image imagesrcset="./a.png 1x,./b.png 2x"></head><body>
<img src=./a.png alt=x srcset="./a.png 200w,./b.png 400w">
<input type=text>
<input type=checkbox checked>
<option selected>o</option>
<a href=./a.png>padded url</a>
<a href=&x&y>padded url that needs no quotes once trimmed</a>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<head>
<meta name=viewport content="&#x77;&#x69;&#x64;&#x74;&#x68;&#x3d;&#x64;&#x65;&#x76;&#x69;&#x63;&#x65;&#x2d;&#x77;&#x69;&#x64;&#x74;&#x68;&#x2c;&#x20;&#x69;&#x6e;&#x69;&#x74;&#x69;&#x61;&#x6c;&#x2d;&#x73;&#x63;&#x61;&#x6c;&#x65;&#x3d;&#x31;">
<link rel=preload as=image imagesrcset="&#x2e;&#x2f;&#x61;&#x2e;&#x70;&#x6e;&#x67;&#x20;&#x31;&#x78;&#x2c;&#x20;&#x2e;&#x2f;&#x62;&#x2e;&#x70;&#x6e;&#x67;&#x20;&#x32;&#x78;">
</head>
<body>
<img src="./a.png" alt=x srcset="&#x2e;&#x2f;&#x61;&#x2e;&#x70;&#x6e;&#x67;&#x20;&#x32;&#x30;&#x30;&#x77;&#x2c;&#x20;&#x2e;&#x2f;&#x62;&#x2e;&#x70;&#x6e;&#x67;&#x20;&#x34;&#x30;&#x30;&#x77;">
<input type="&#x54;&#x45;&#x58;&#x54;">
<input type="checkbox" checked="&#x63;&#x68;&#x65;&#x63;&#x6b;&#x65;&#x64;">
<option selected="&#x53;&#x45;&#x4c;&#x45;&#x43;&#x54;&#x45;&#x44;">o</option>
<a href="&#x20;&#x20;&#x2e;&#x2f;&#x61;&#x2e;&#x70;&#x6e;&#x67;&#x20;&#x20;">padded url</a>
<a href=" &x&y ">padded url that needs no quotes once trimmed</a>
</body>
</html>

```
