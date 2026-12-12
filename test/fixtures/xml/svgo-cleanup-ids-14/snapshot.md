## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,103|91,92|103,104]" open[0,105|1,4] text[105,110] open[110,117|111,116] text[117,209] close[209,217|211,216] text[217,222] open[222,228|223,227] text[228,237] attr[245,247|249,255|248,249|255,256]" attr[257,261|263,266|262,263|266,267]" attr[268,270|272,274|271,272|274,275]" attr[276,278|280,282|279,280|282,283]" attr[284,285|287,289|286,287|289,290]" open[237,292|238,244|290,291]/ text[292,301] attr[307,309|311,315|310,311|315,316]" attr[317,321|323,327|322,323|327,328]" attr[329,330|332,334|331,332|334,335]" attr[336,337|339,341|338,339|341,342]" attr[343,348|350,353|349,350|353,354]" attr[355,361|363,366|362,363|366,367]" open[301,369|302,306|367,368]/ text[369,374] close[374,381|376,380] text[381,386] attr[389,391|393,404|392,393|404,405]" attr[406,411|413,419|412,413|419,420]" open[386,421|387,388] text[421,430] attr[435,445|447,454|446,447|454,455]" open[430,457|431,434|455,456]/ text[457,466] attr[471,475|477,482|476,477|482,483]" open[466,485|467,470|483,484]/ text[485,490] close[490,494|492,493] text[494,495] close[495,501|497,500] text[501,502] end=502
```

## parses: tree

```
Document[0,502]
  childNodes: Element[0,501] name="svg" name[1,4] content[105,495] startTag[0,105] endTag[495,501]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,104] name="viewBox" value="0 0 120 120" name[83,90] value[92,103]
    childNodes[0]: Text[105,110] value="\n    "
    childNodes[1]: Element[110,217] name="style" name[111,116] content[117,209] startTag[110,117] endTag[209,217]
      childNodes: Text[117,209] value="\n        svg .hidden { display: none; }\n        svg .hidden:target { display: inline; }\n    "
    childNodes[2]: Text[217,222] value="\n    "
    childNodes[3]: Element[222,381] name="defs" name[223,227] content[228,374] startTag[222,228] endTag[374,381]
      childNodes[0]: Text[228,237] value="\n        "
      childNodes[1]: Element[237,292] name="circle" selfClosing name[238,244] content[292,292] startTag[237,292]
        attributes[0]: Attribute[245,256] name="id" value="circle" name[245,247] value[249,255]
        attributes[1]: Attribute[257,267] name="fill" value="red" name[257,261] value[263,266]
        attributes[2]: Attribute[268,275] name="cx" value="60" name[268,270] value[272,274]
        attributes[3]: Attribute[276,283] name="cy" value="60" name[276,278] value[280,282]
        attributes[4]: Attribute[284,290] name="r" value="50" name[284,285] value[287,289]
      childNodes[2]: Text[292,301] value="\n        "
      childNodes[3]: Element[301,369] name="rect" selfClosing name[302,306] content[369,369] startTag[301,369]
        attributes[0]: Attribute[307,316] name="id" value="rect" name[307,309] value[311,315]
        attributes[1]: Attribute[317,328] name="fill" value="blue" name[317,321] value[323,327]
        attributes[2]: Attribute[329,335] name="x" value="10" name[329,330] value[332,334]
        attributes[3]: Attribute[336,342] name="y" value="10" name[336,337] value[339,341]
        attributes[4]: Attribute[343,354] name="width" value="100" name[343,348] value[350,353]
        attributes[5]: Attribute[355,367] name="height" value="100" name[355,361] value[363,366]
      childNodes[4]: Text[369,374] value="\n    "
    childNodes[4]: Text[381,386] value="\n    "
    childNodes[5]: Element[386,494] name="g" name[387,388] content[421,490] startTag[386,421] endTag[490,494]
      attributes[0]: Attribute[389,405] name="id" value="pre1_figure" name[389,391] value[393,404]
      attributes[1]: Attribute[406,420] name="class" value="hidden" name[406,411] value[413,419]
      childNodes[0]: Text[421,430] value="\n        "
      childNodes[1]: Element[430,457] name="use" selfClosing name[431,434] content[457,457] startTag[430,457]
        attributes: Attribute[435,455] name="xlink:href" value="#circle" name[435,445] value[447,454]
      childNodes[2]: Text[457,466] value="\n        "
      childNodes[3]: Element[466,485] name="use" selfClosing name[467,470] content[485,485] startTag[466,485]
        attributes: Attribute[471,483] name="href" value="#rect" name[471,475] value[477,482]
      childNodes[4]: Text[485,490] value="\n    "
    childNodes[6]: Text[494,495] value="\n"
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
    <defs>
        <circle id="circle" fill="red" cx="60" cy="60" r="50"/>
        <rect id="rect" fill="blue" x="10" y="10" width="100" height="100"/>
    </defs>
    <g id="pre1_figure" class="hidden">
        <use xlink:href="#circle"/>
        <use href="#rect"/>
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><style>svg .hidden{display:none}svg .hidden:target{display:inline}</style><defs><circle id="circle" fill="red" cx="60" cy="60" r="50"/><rect id="rect" fill="blue" height="100" width="100" x="10" y="10"/></defs><g id="pre1_figure" class="hidden"><use xlink:href="#circle"/><use href="#rect"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 120 120">
    <style>
        svg .hidden { display: none; }
        svg .hidden:target { display: inline; }
    </style>
    <defs>
        <circle id="circle" fill="red" cx="60" cy="60" r="50"/>
        <rect id="rect" fill="blue" x="10" y="10" width="100" height="100"/>
    </defs>
    <g id="pre1_figure" class="hidden">
        <use xlink:href="#circle"/>
        <use href="#rect"/>
    </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 120 120">
    <style>
        svg .hidden { display: none; }
        svg .hidden:target { display: inline; }
    </style>
    <defs>
        <circle id="circle" fill="red" cx="60" cy="60" r="50"/>
        <rect id="rect" fill="blue" x="10" y="10" width="100" height="100"/>
    </defs>
    <g id="pre1_figure" class="hidden">
        <use xlink:href="#circle"/>
        <use href="#rect"/>
    </g>
</svg>

```
