## tokenizes: tokens

```
comment[0,39|2,37|0,2]<? text[39,44] attr[49,56|58,61|57,58|61,62]" attr[63,65|67,74|66,67|74,75]" attr[76,81|83,109|82,83|109,110]" attr[111,122|124,152|123,124|152,153]" attr[154,155|157,160|156,157|160,161]" attr[162,163|165,168|164,165|168,169]" attr[170,177|179,190|178,179|190,191]" attr[192,197|199,233|198,199|233,234]" attr[235,244|246,254|245,246|254,255]" open[44,256|45,48] text[256,265] attr[272,276|278,286|277,278|286,287]" open[265,288|266,271] text[288,349] close[349,357|351,356] text[357,366] attr[374,379|381,384|380,381|384,385]" attr[386,388|390,392|389,390|392,393]" attr[394,396|398,400|397,398|400,401]" attr[402,403|405,407|404,405|407,408]" open[366,411|367,373|409,410]/ text[411,416] close[416,422|418,421] text[422,423] end=423
```

## parses: tree

```
Document[0,423]
  childNodes[0]: ProcessingInstruction[0,39] name="xml" value="version=\"1.0\" encoding=\"utf-16\""
  childNodes[1]: Element[44,422] name="svg" name[45,48] content[256,416] startTag[44,256] endTag[416,422]
    attributes[0]: Attribute[49,62] name="version" value="1.1" name[49,56] value[58,61]
    attributes[1]: Attribute[63,75] name="id" value="Layer_1" name[63,65] value[67,74]
    attributes[2]: Attribute[76,110] name="xmlns" value="http://www.w3.org/2000/svg" name[76,81] value[83,109]
    attributes[3]: Attribute[111,153] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[111,122] value[124,152]
    attributes[4]: Attribute[154,161] name="x" value="0px" name[154,155] value[157,160]
    attributes[5]: Attribute[162,169] name="y" value="0px" name[162,163] value[165,168]
    attributes[6]: Attribute[170,191] name="viewBox" value="0 0 100 100" name[170,177] value[179,190]
    attributes[7]: Attribute[192,234] name="style" value="enable-background:new 0 0 100 100;" name[192,197] value[199,233]
    attributes[8]: Attribute[235,255] name="xml:space" value="preserve" name[235,244] value[246,254]
    childNodes[0]: Text[256,265] value="\n        "
    childNodes[1]: Element[265,357] name="style" name[266,271] content[288,349] startTag[265,288] endTag[349,357]
      attributes: Attribute[272,287] name="type" value="text/css" name[272,276] value[278,286]
      childNodes: Text[288,349] value="\n        .st0 {\n            fill: #231F20;\n        }\n        "
    childNodes[2]: Text[357,366] value="\n        "
    childNodes[3]: Element[366,411] name="circle" selfClosing name[367,373] content[411,411] startTag[366,411]
      attributes[0]: Attribute[374,385] name="class" value="st0" name[374,379] value[381,384]
      attributes[1]: Attribute[386,393] name="cx" value="50" name[386,388] value[390,392]
      attributes[2]: Attribute[394,401] name="cy" value="50" name[394,396] value[398,400]
      attributes[3]: Attribute[402,408] name="r" value="50" name[402,403] value[405,407]
    childNodes[4]: Text[411,416] value="\n    "
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="utf-16"?><svg
  version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
  viewBox="0 0 100 100" style="enable-background:new 0 0 100 100;"
  xml:space="preserve"
>
        <style type="text/css">
        .st0 {
            fill: #231F20;
        }
        </style>
        <circle class="st0" cx="50" cy="50" r="50"/>
    </svg>
```

## prints {"mode":"minify"}: code

```
<?xml version="1.0" encoding="utf-16"?><svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 100 100" style="enable-background:new 0 0 100 100;" xml:space="preserve">
        <style type="text/css">
        .st0 {
            fill: #231F20;
        }
        </style>
        <circle class="st0" cx="50" cy="50" r="50"/>
    </svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<?xml version="1.0" encoding="utf-16"?><svg id="Layer_1" style="enable-background:new 0 0 100 100" version="1.1" viewBox="0 0 100 100" x="0" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" y="0"><style type="text/css">.st0{fill:#231f20}</style><circle class="st0" cx="50" cy="50" r="50"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="utf-16"?>
    <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 100 100" style="enable-background:new 0 0 100 100;" xml:space="preserve">
        <style type="text/css">
        .st0 {
            fill: #231F20;
        }
        </style>
        <circle class="st0" cx="50" cy="50" r="50" />
    </svg>

```
