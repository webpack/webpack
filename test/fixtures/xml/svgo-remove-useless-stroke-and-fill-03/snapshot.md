## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] open[45,52|46,51] text[52,67] close[67,75|69,74] text[75,80] attr[88,92|94,98|93,94|98,99]" attr[100,109|111,118|110,111|118,119]" attr[120,122|124,126|123,124|126,127]" attr[128,130|132,134|131,132|134,135]" attr[136,137|139,141|138,139|141,142]" open[80,144|81,87|142,143]/ text[144,149] attr[157,169|171,172|170,171|172,173]" attr[174,183|185,192|184,185|192,193]" attr[194,196|198,200|197,198|200,201]" attr[202,204|206,208|205,206|208,209]" attr[210,211|213,215|212,213|215,216]" open[149,218|150,156|216,217]/ text[218,223] attr[231,235|237,240|236,237|240,241]" attr[242,254|256,257|255,256|257,258]" attr[259,276|278,279|277,278|279,280]" attr[281,283|285,287|284,285|287,288]" attr[289,291|293,295|292,293|295,296]" attr[297,298|300,302|299,300|302,303]" open[223,305|224,230|303,304]/ text[305,310] attr[318,322|324,327|323,324|327,328]" attr[329,335|337,341|336,337|341,342]" attr[343,355|357,358|356,357|358,359]" attr[360,377|379,380|378,379|380,381]" attr[382,396|398,399|397,398|399,400]" attr[401,403|405,407|404,405|407,408]" attr[409,411|413,415|412,413|415,416]" attr[417,418|420,422|419,420|422,423]" open[310,425|311,317|423,424]/ text[425,426] close[426,432|428,431] text[432,433] end=433
```

## parses: tree

```
Document[0,433]
  childNodes: Element[0,432] name="svg" name[1,4] content[40,426] startTag[0,40] endTag[426,432]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,75] name="style" name[46,51] content[52,67] startTag[45,52] endTag[67,75]
      childNodes: Text[52,67] value="\n        …\n    "
    childNodes[2]: Text[75,80] value="\n    "
    childNodes[3]: Element[80,144] name="circle" selfClosing name[81,87] content[144,144] startTag[80,144]
      attributes[0]: Attribute[88,99] name="fill" value="none" name[88,92] value[94,98]
      attributes[1]: Attribute[100,119] name="fill-rule" value="evenodd" name[100,109] value[111,118]
      attributes[2]: Attribute[120,127] name="cx" value="60" name[120,122] value[124,126]
      attributes[3]: Attribute[128,135] name="cy" value="60" name[128,130] value[132,134]
      attributes[4]: Attribute[136,142] name="r" value="50" name[136,137] value[139,141]
    childNodes[4]: Text[144,149] value="\n    "
    childNodes[5]: Element[149,218] name="circle" selfClosing name[150,156] content[218,218] startTag[149,218]
      attributes[0]: Attribute[157,173] name="fill-opacity" value="0" name[157,169] value[171,172]
      attributes[1]: Attribute[174,193] name="fill-rule" value="evenodd" name[174,183] value[185,192]
      attributes[2]: Attribute[194,201] name="cx" value="90" name[194,196] value[198,200]
      attributes[3]: Attribute[202,209] name="cy" value="60" name[202,204] value[206,208]
      attributes[4]: Attribute[210,216] name="r" value="50" name[210,211] value[213,215]
    childNodes[6]: Text[218,223] value="\n    "
    childNodes[7]: Element[223,305] name="circle" selfClosing name[224,230] content[305,305] startTag[223,305]
      attributes[0]: Attribute[231,241] name="fill" value="red" name[231,235] value[237,240]
      attributes[1]: Attribute[242,258] name="stroke-width" value="6" name[242,254] value[256,257]
      attributes[2]: Attribute[259,280] name="stroke-dashoffset" value="5" name[259,276] value[278,279]
      attributes[3]: Attribute[281,288] name="cx" value="60" name[281,283] value[285,287]
      attributes[4]: Attribute[289,296] name="cy" value="60" name[289,291] value[293,295]
      attributes[5]: Attribute[297,303] name="r" value="50" name[297,298] value[300,302]
    childNodes[8]: Text[305,310] value="\n    "
    childNodes[9]: Element[310,425] name="circle" selfClosing name[311,317] content[425,425] startTag[310,425]
      attributes[0]: Attribute[318,328] name="fill" value="red" name[318,322] value[324,327]
      attributes[1]: Attribute[329,342] name="stroke" value="#000" name[329,335] value[337,341]
      attributes[2]: Attribute[343,359] name="stroke-width" value="6" name[343,355] value[357,358]
      attributes[3]: Attribute[360,381] name="stroke-dashoffset" value="5" name[360,377] value[379,380]
      attributes[4]: Attribute[382,400] name="stroke-opacity" value="0" name[382,396] value[398,399]
      attributes[5]: Attribute[401,408] name="cx" value="60" name[401,403] value[405,407]
      attributes[6]: Attribute[409,416] name="cy" value="60" name[409,411] value[413,415]
      attributes[7]: Attribute[417,423] name="r" value="50" name[417,418] value[420,422]
    childNodes[10]: Text[425,426] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
        …
    </style>
    <circle fill="none" fill-rule="evenodd" cx="60" cy="60" r="50"/>
    <circle fill-opacity="0" fill-rule="evenodd" cx="90" cy="60" r="50"/>
    <circle
  fill="red" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"
/>
    <circle
  fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5"
  stroke-opacity="0" cx="60" cy="60" r="50"
/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><style/><circle cx="60" cy="60" r="50" fill="none" fill-rule="evenodd"/><circle cx="90" cy="60" r="50" fill-rule="evenodd" fill-opacity="0"/><circle cx="60" cy="60" r="50" fill="red" stroke-dashoffset="5" stroke-width="6"/><circle cx="60" cy="60" r="50" fill="red" stroke-dashoffset="5" stroke-width="6" stroke="#000" stroke-opacity="0"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
        …
    </style>
    <circle fill="none" fill-rule="evenodd" cx="60" cy="60" r="50"/>
    <circle fill-opacity="0" fill-rule="evenodd" cx="90" cy="60" r="50"/>
    <circle fill="red" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <style>
        …
    </style>
    <circle fill="none" fill-rule="evenodd" cx="60" cy="60" r="50"/>
    <circle fill-opacity="0" fill-rule="evenodd" cx="90" cy="60" r="50"/>
    <circle fill="red" stroke-width="6" stroke-dashoffset="5" cx="60" cy="60" r="50"/>
    <circle fill="red" stroke="#000" stroke-width="6" stroke-dashoffset="5" stroke-opacity="0" cx="60" cy="60" r="50"/>
</svg>

```
