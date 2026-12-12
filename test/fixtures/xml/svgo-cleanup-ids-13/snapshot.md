## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,103|91,92|103,104]" open[0,105|1,4] text[105,110] open[110,117|111,116] text[117,209] close[209,217|211,216] text[217,222] attr[230,232|234,245|233,234|245,246]" attr[247,252|254,260|253,254|260,261]" attr[262,266|268,271|267,268|271,272]" attr[273,275|277,279|276,277|279,280]" attr[281,283|285,287|284,285|287,288]" attr[289,290|292,294|291,292|294,295]" open[222,297|223,229|295,296]/ text[297,302] attr[308,310|312,321|311,312|321,322]" attr[323,328|330,336|329,330|336,337]" attr[338,342|344,348|343,344|348,349]" attr[350,351|353,355|352,353|355,356]" attr[357,358|360,362|359,360|362,363]" attr[364,369|371,374|370,371|374,375]" attr[376,382|384,387|383,384|387,388]" open[302,390|303,307|388,389]/ text[390,391] close[391,397|393,396] text[397,398] end=398
```

## parses: tree

```
Document[0,398]
  childNodes: Element[0,397] name="svg" name[1,4] content[105,391] startTag[0,105] endTag[391,397]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,104] name="viewBox" value="0 0 120 120" name[83,90] value[92,103]
    childNodes[0]: Text[105,110] value="\n    "
    childNodes[1]: Element[110,217] name="style" name[111,116] content[117,209] startTag[110,117] endTag[209,217]
      childNodes: Text[117,209] value="\n        svg .hidden { display: none; }\n        svg .hidden:target { display: inline; }\n    "
    childNodes[2]: Text[217,222] value="\n    "
    childNodes[3]: Element[222,297] name="circle" selfClosing name[223,229] content[297,297] startTag[222,297]
      attributes[0]: Attribute[230,246] name="id" value="pre1_circle" name[230,232] value[234,245]
      attributes[1]: Attribute[247,261] name="class" value="hidden" name[247,252] value[254,260]
      attributes[2]: Attribute[262,272] name="fill" value="red" name[262,266] value[268,271]
      attributes[3]: Attribute[273,280] name="cx" value="60" name[273,275] value[277,279]
      attributes[4]: Attribute[281,288] name="cy" value="60" name[281,283] value[285,287]
      attributes[5]: Attribute[289,295] name="r" value="50" name[289,290] value[292,294]
    childNodes[4]: Text[297,302] value="\n    "
    childNodes[5]: Element[302,390] name="rect" selfClosing name[303,307] content[390,390] startTag[302,390]
      attributes[0]: Attribute[308,322] name="id" value="pre2_rect" name[308,310] value[312,321]
      attributes[1]: Attribute[323,337] name="class" value="hidden" name[323,328] value[330,336]
      attributes[2]: Attribute[338,349] name="fill" value="blue" name[338,342] value[344,348]
      attributes[3]: Attribute[350,356] name="x" value="10" name[350,351] value[353,355]
      attributes[4]: Attribute[357,363] name="y" value="10" name[357,358] value[360,362]
      attributes[5]: Attribute[364,375] name="width" value="100" name[364,369] value[371,374]
      attributes[6]: Attribute[376,388] name="height" value="100" name[376,382] value[384,387]
    childNodes[6]: Text[390,391] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  viewBox="0 0 120 120"
>
    <style>
        svg .hidden { display: none; }
        svg .hidden:target { display: inline; }
    </style>
    <circle id="pre1_circle" class="hidden" fill="red" cx="60" cy="60" r="50"/>
    <rect
  id="pre2_rect" class="hidden" fill="blue" x="10" y="10" width="100"
  height="100"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>svg .hidden{display:none}svg .hidden:target{display:inline}</style><circle class="hidden" fill="red" id="pre1_circle" cx="60" cy="60" r="50"/><rect class="hidden" fill="blue" id="pre2_rect" height="100" width="100" x="10" y="10"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 120 120">
    <style>
        svg .hidden { display: none; }
        svg .hidden:target { display: inline; }
    </style>
    <circle id="pre1_circle" class="hidden" fill="red" cx="60" cy="60" r="50"/>
    <rect id="pre2_rect" class="hidden" fill="blue" x="10" y="10" width="100" height="100"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 120 120">
    <style>
        svg .hidden { display: none; }
        svg .hidden:target { display: inline; }
    </style>
    <circle id="pre1_circle" class="hidden" fill="red" cx="60" cy="60" r="50"/>
    <rect id="pre2_rect" class="hidden" fill="blue" x="10" y="10" width="100" height="100"/>
</svg>

```
