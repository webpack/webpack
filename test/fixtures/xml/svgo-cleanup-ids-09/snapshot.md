## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,103|91,92|103,104]" open[0,105|1,4] text[105,110] open[110,117|111,116] text[117,209] close[209,217|211,216] text[217,222] attr[230,232|234,240|233,234|240,241]" attr[242,247|249,255|248,249|255,256]" attr[257,261|263,266|262,263|266,267]" attr[268,270|272,274|271,272|274,275]" attr[276,278|280,282|279,280|282,283]" attr[284,285|287,289|286,287|289,290]" open[222,292|223,229|290,291]/ text[292,297] attr[303,305|307,311|306,307|311,312]" attr[313,318|320,326|319,320|326,327]" attr[328,332|334,338|333,334|338,339]" attr[340,341|343,345|342,343|345,346]" attr[347,348|350,352|349,350|352,353]" attr[354,359|361,364|360,361|364,365]" attr[366,372|374,377|373,374|377,378]" open[297,380|298,302|378,379]/ text[380,381] close[381,387|383,386] text[387,388] end=388
```

## parses: tree

```
Document[0,388]
  childNodes: Element[0,387] name="svg" name[1,4] content[105,381] startTag[0,105] endTag[381,387]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,104] name="viewBox" value="0 0 120 120" name[83,90] value[92,103]
    childNodes[0]: Text[105,110] value="\n    "
    childNodes[1]: Element[110,217] name="style" name[111,116] content[117,209] startTag[110,117] endTag[209,217]
      childNodes: Text[117,209] value="\n        svg .hidden { display: none; }\n        svg .hidden:target { display: inline; }\n    "
    childNodes[2]: Text[217,222] value="\n    "
    childNodes[3]: Element[222,292] name="circle" selfClosing name[223,229] content[292,292] startTag[222,292]
      attributes[0]: Attribute[230,241] name="id" value="circle" name[230,232] value[234,240]
      attributes[1]: Attribute[242,256] name="class" value="hidden" name[242,247] value[249,255]
      attributes[2]: Attribute[257,267] name="fill" value="red" name[257,261] value[263,266]
      attributes[3]: Attribute[268,275] name="cx" value="60" name[268,270] value[272,274]
      attributes[4]: Attribute[276,283] name="cy" value="60" name[276,278] value[280,282]
      attributes[5]: Attribute[284,290] name="r" value="50" name[284,285] value[287,289]
    childNodes[4]: Text[292,297] value="\n    "
    childNodes[5]: Element[297,380] name="rect" selfClosing name[298,302] content[380,380] startTag[297,380]
      attributes[0]: Attribute[303,312] name="id" value="rect" name[303,305] value[307,311]
      attributes[1]: Attribute[313,327] name="class" value="hidden" name[313,318] value[320,326]
      attributes[2]: Attribute[328,339] name="fill" value="blue" name[328,332] value[334,338]
      attributes[3]: Attribute[340,346] name="x" value="10" name[340,341] value[343,345]
      attributes[4]: Attribute[347,353] name="y" value="10" name[347,348] value[350,352]
      attributes[5]: Attribute[354,365] name="width" value="100" name[354,359] value[361,364]
      attributes[6]: Attribute[366,378] name="height" value="100" name[366,372] value[374,377]
    childNodes[6]: Text[380,381] value="\n"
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
    <circle id="circle" class="hidden" fill="red" cx="60" cy="60" r="50"/>
    <rect
  id="rect" class="hidden" fill="blue" x="10" y="10" width="100" height="100"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true,"renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><style>svg .hidden{display:none}svg .hidden:target{display:inline}</style><circle class="hidden" fill="red" id="circle" cx="60" cy="60" r="50"/><rect class="hidden" fill="blue" id="rect" height="100" width="100" x="10" y="10"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 120 120">
    <style>
        svg .hidden { display: none; }
        svg .hidden:target { display: inline; }
    </style>
    <circle id="circle" class="hidden" fill="red" cx="60" cy="60" r="50"/>
    <rect id="rect" class="hidden" fill="blue" x="10" y="10" width="100" height="100"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 120 120">
    <style>
        svg .hidden { display: none; }
        svg .hidden:target { display: inline; }
    </style>
    <circle id="circle" class="hidden" fill="red" cx="60" cy="60" r="50"/>
    <rect id="rect" class="hidden" fill="blue" x="10" y="10" width="100" height="100"/>
</svg>

```
