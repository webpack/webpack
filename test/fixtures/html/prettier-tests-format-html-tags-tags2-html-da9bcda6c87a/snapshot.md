## tokenizes: tokens

```
open[0,5|1,4] text[5,11] open[11,21|12,20] text[21,69] close[69,80|71,79] text[80,85] close[85,91|87,90] text[91,93] open[93,98|94,97] text[98,104] open[104,113|105,112] open[113,122|114,121] text[122,150] close[150,160|152,159] text[160,167] close[167,177|169,176] text[177,182] close[182,188|184,187] text[188,190] open[190,195|191,194] text[195,201] attr[209,213|-1,-1] open[201,214|202,208] text[214,262] close[262,271|264,270] text[271,276] close[276,282|278,281] text[282,284] open[284,289|285,288] text[289,295] attr[303,307|309,318|308,309|318,319]" open[295,320|296,302] attr[327,331|333,341|332,333|341,342]" attr[343,348|350,354|349,350|354,355]" open[320,357|321,326|355,356]/ attr[364,368|370,378|369,370|378,379]" attr[380,385|387,391|386,387|391,392]" open[357,394|358,363|392,393]/ close[394,403|396,402] text[403,408] close[408,414|410,413] text[414,416] open[416,421|417,420] text[421,427] attr[434,437|439,440|438,439|440,441]" attr[442,445|447,448|446,447|448,449]" attr[450,453|455,457|454,455|457,458]" attr[459,463|465,467|464,465|467,468]" attr[469,476|478,480|477,478|480,481]" attr[482,487|489,491|488,489|491,492]" open[427,493|428,433] close[493,501|495,500] text[501,506] close[506,512|508,511] text[512,514] open[514,519|515,518] text[519,525] attr[535,540|542,544|541,542|544,545]" attr[546,549|551,552|550,551|552,553]" open[525,554|526,534] close[554,565|556,564] text[565,570] close[570,576|572,575] text[576,577] end=577
```

## parses: tree

```
Document[0,577]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,91] name="div" name[1,4] content[5,85] startTag[0,5] endTag[85,91]
        childNodes[0]: Text[5,11] value="before"
        childNodes[1]: Element[11,80] name="noscript" name[12,20] content[21,69] startTag[11,21] endTag[69,80]
          childNodes: Text[21,69] value="noscript long long long long long long long long"
        childNodes[2]: Text[80,85] value="after"
      childNodes[1]: Text[91,93] value="\n\n"
      childNodes[2]: Element[93,188] name="div" name[94,97] content[98,182] startTag[93,98] endTag[182,188]
        childNodes[0]: Text[98,104] value="before"
        childNodes[1]: Element[104,177] name="details" name[105,112] content[113,167] startTag[104,113] endTag[167,177]
          childNodes[0]: Element[113,160] name="summary" name[114,121] content[122,150] startTag[113,122] endTag[150,160]
            childNodes: Text[122,150] value="summary long long long long "
          childNodes[1]: Text[160,167] value="details"
        childNodes[2]: Text[177,182] value="after"
      childNodes[3]: Text[188,190] value="\n\n"
      childNodes[4]: Element[190,282] name="div" name[191,194] content[195,276] startTag[190,195] endTag[276,282]
        childNodes[0]: Text[195,201] value="before"
        childNodes[1]: Element[201,271] name="dialog" name[202,208] content[214,262] startTag[201,214] endTag[262,271]
          attributes: Attribute[209,213] name="open" name[209,213]
          childNodes: Text[214,262] value="dialog long long long long  long long long long "
        childNodes[2]: Text[271,276] value="after"
      childNodes[5]: Text[282,284] value="\n\n"
      childNodes[6]: Element[284,414] name="div" name[285,288] content[289,408] startTag[284,289] endTag[408,414]
        childNodes[0]: Text[289,295] value="before"
        childNodes[1]: Element[295,403] name="object" name[296,302] content[320,394] startTag[295,320] endTag[394,403]
          attributes: Attribute[303,319] name="data" value="horse.wav" name[303,307] value[309,318]
          childNodes[0]: Element[320,357] name="param" selfClosing name[321,326] content[357,357] startTag[320,357]
            attributes[0]: Attribute[327,342] name="name" value="autoplay" name[327,331] value[333,341]
            attributes[1]: Attribute[343,355] name="value" value="true" name[343,348] value[350,354]
          childNodes[1]: Element[357,394] name="param" selfClosing name[358,363] content[394,394] startTag[357,394]
            attributes[0]: Attribute[364,379] name="name" value="autoplay" name[364,368] value[370,378]
            attributes[1]: Attribute[380,392] name="value" value="true" name[380,385] value[387,391]
        childNodes[2]: Text[403,408] value="after"
      childNodes[7]: Text[414,416] value="\n\n"
      childNodes[8]: Element[416,512] name="div" name[417,420] content[421,506] startTag[416,421] endTag[506,512]
        childNodes[0]: Text[421,427] value="before"
        childNodes[1]: Element[427,501] name="meter" name[428,433] content[493,493] startTag[427,493] endTag[493,501]
          attributes[0]: Attribute[434,441] name="min" value="0" name[434,437] value[439,440]
          attributes[1]: Attribute[442,449] name="max" value="1" name[442,445] value[447,448]
          attributes[2]: Attribute[450,458] name="low" value=".4" name[450,453] value[455,457]
          attributes[3]: Attribute[459,468] name="high" value=".7" name[459,463] value[465,467]
          attributes[4]: Attribute[469,481] name="optimum" value=".5" name[469,476] value[478,480]
          attributes[5]: Attribute[482,492] name="value" value=".2" name[482,487] value[489,491]
        childNodes[2]: Text[501,506] value="after"
      childNodes[9]: Text[512,514] value="\n\n"
      childNodes[10]: Element[514,576] name="div" name[515,518] content[519,570] startTag[514,519] endTag[570,576]
        childNodes[0]: Text[519,525] value="before"
        childNodes[1]: Element[525,565] name="progress" name[526,534] content[554,554] startTag[525,554] endTag[554,565]
          attributes[0]: Attribute[535,545] name="value" value=".5" name[535,540] value[542,544]
          attributes[1]: Attribute[546,553] name="max" value="1" name[546,549] value[551,552]
        childNodes[2]: Text[565,570] value="after"
      childNodes[11]: Text[576,577] value="\n"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div
  >before<noscript
    >noscript long long long long long long long long</noscript
  >after</div
>

<div
  >before<details
    ><summary>summary long long long long </summary>details</details
  >after</div
>

<div
  >before<dialog open
    >dialog long long long long  long long long long </dialog
  >after</div
>

<div
  >before<object data="horse.wav"
    ><param name="autoplay" value="true" /><param
      name="autoplay"
      value="true"
    /></object
  >after</div
>

<div
  >before<meter
    min="0"
    max="1"
    low=".4"
    high=".7"
    optimum=".5"
    value=".2"
  ></meter>after</div
>

<div>before<progress value=".5" max="1"></progress>after</div>

```

## prints {"mode":"minify"}: code

```
<div>before<noscript>noscript long long long long long long long long</noscript>after</div>

<div>before<details><summary>summary long long long long </summary>details</details>after</div>

<div>before<dialog open>dialog long long long long  long long long long </dialog>after</div>

<div>before<object data=horse.wav><param name=autoplay value=true><param name=autoplay value=true></object>after</div>

<div>before<meter min=0 max=1 low=.4 high=.7 optimum=.5 value=.2></meter>after</div>

<div>before<progress value=.5 max=1></progress>after</div>

```

## prints {"mode":"copy"}: code

```
<div>before<noscript>noscript long long long long long long long long</noscript>after</div>

<div>before<details><summary>summary long long long long </summary>details</details>after</div>

<div>before<dialog open>dialog long long long long  long long long long </dialog>after</div>

<div>before<object data="horse.wav"><param name="autoplay" value="true"/><param name="autoplay" value="true"/></object>after</div>

<div>before<meter min="0" max="1" low=".4" high=".7" optimum=".5" value=".2"></meter>after</div>

<div>before<progress value=".5" max="1"></progress>after</div>

```
