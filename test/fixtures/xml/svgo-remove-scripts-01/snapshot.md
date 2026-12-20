## tokenizes: tokens

```
comment[0,39|2,37|0,2]<? text[39,44] attr[49,56|58,61|57,58|61,62]" attr[63,65|67,74|66,67|74,75]" attr[76,81|83,109|82,83|109,110]" attr[111,122|124,152|123,124|152,153]" attr[154,155|157,160|156,157|160,161]" attr[162,163|165,168|164,165|168,169]" attr[170,177|179,190|178,179|190,191]" attr[192,197|199,233|198,199|233,234]" attr[235,244|246,254|245,246|254,255]" open[44,256|45,48] text[256,265] open[265,273|266,272] close[273,282|275,281] text[282,291] attr[299,304|306,309|305,306|309,310]" attr[311,313|315,317|314,315|317,318]" attr[319,321|323,325|322,323|325,326]" attr[327,328|330,332|329,330|332,333]" open[291,336|292,298|334,335]/ text[336,341] close[341,347|343,346] text[347,348] end=348
```

## parses: tree

```
Document[0,348]
  childNodes[0]: ProcessingInstruction[0,39] name="xml" value="version=\"1.0\" encoding=\"utf-16\""
  childNodes[1]: Element[44,347] name="svg" name[45,48] content[256,341] startTag[44,256] endTag[341,347]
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
    childNodes[1]: Element[265,282] name="script" name[266,272] content[273,273] startTag[265,273] endTag[273,282]
    childNodes[2]: Text[282,291] value="\n        "
    childNodes[3]: Element[291,336] name="circle" selfClosing name[292,298] content[336,336] startTag[291,336]
      attributes[0]: Attribute[299,310] name="class" value="st0" name[299,304] value[306,309]
      attributes[1]: Attribute[311,318] name="cx" value="50" name[311,313] value[315,317]
      attributes[2]: Attribute[319,326] name="cy" value="50" name[319,321] value[323,325]
      attributes[3]: Attribute[327,333] name="r" value="50" name[327,328] value[330,332]
    childNodes[4]: Text[336,341] value="\n    "
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="utf-16"?><svg
  version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
  viewBox="0 0 100 100" style="enable-background:new 0 0 100 100;"
  xml:space="preserve"
>
        <script></script>
        <circle class="st0" cx="50" cy="50" r="50"/>
    </svg>
```

## prints {"mode":"minify"}: code

```
<?xml version="1.0" encoding="utf-16"?><svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 100 100" style="enable-background:new 0 0 100 100;" xml:space="preserve">
        <script/>
        <circle class="st0" cx="50" cy="50" r="50"/>
    </svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<?xml version="1.0" encoding="utf-16"?><svg id="Layer_1" style="enable-background:new 0 0 100 100" version="1.1" viewBox="0 0 100 100" x="0" xml:space="preserve" xmlns="http://www.w3.org/2000/svg" y="0"><script/><circle class="st0" cx="50" cy="50" r="50"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="utf-16"?>
    <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 100 100" style="enable-background:new 0 0 100 100;" xml:space="preserve">
        <script></script>
        <circle class="st0" cx="50" cy="50" r="50" />
    </svg>

```
