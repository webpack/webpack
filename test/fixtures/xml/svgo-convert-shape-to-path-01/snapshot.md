## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,45] attr[51,56|58,62|57,58|62,63]" open[45,65|46,50|63,64]/ text[65,70] attr[76,81|83,87|82,83|87,88]" attr[89,95|97,101|96,97|101,102]" open[70,104|71,75|102,103]/ text[104,109] attr[115,116|118,121|117,118|121,122]" attr[123,124|126,129|125,126|129,130]" attr[131,136|138,141|137,138|141,142]" attr[143,149|151,154|150,151|154,155]" open[109,157|110,114|155,156]/ text[157,162] attr[168,169|171,175|170,171|175,176]" attr[177,178|180,184|179,180|184,185]" attr[186,191|193,197|192,193|197,198]" attr[199,205|207,211|206,207|211,212]" open[162,214|163,167|212,213]/ text[214,219] attr[225,226|228,230|227,228|230,231]" attr[232,233|235,237|234,235|237,238]" attr[239,244|246,248|245,246|248,249]" attr[250,256|258,260|257,258|260,261]" attr[262,264|266,267|265,266|267,268]" open[219,270|220,224|268,269]/ text[270,275] attr[281,282|284,285|283,284|285,286]" attr[287,288|290,291|289,290|291,292]" attr[293,298|300,302|299,300|302,303]" attr[304,310|312,314|311,312|314,315]" attr[316,318|320,321|319,320|321,322]" open[275,324|276,280|322,323]/ text[324,329] attr[335,340|342,344|341,342|344,345]" attr[346,352|354,356|353,354|356,357]" open[329,359|330,334|357,358]/ text[359,364] attr[370,371|373,375|372,373|375,376]" attr[377,378|380,382|379,380|382,383]" attr[384,389|391,393|390,391|393,394]" attr[395,401|403,405|402,403|405,406]" open[364,408|365,369|406,407]/ text[408,413] attr[419,423|425,429|424,425|429,430]" attr[431,432|434,436|433,434|436,437]" attr[438,439|441,443|440,441|443,444]" attr[445,450|452,454|451,452|454,455]" attr[456,462|464,466|463,464|466,467]" open[413,469|414,418|467,468]/ text[469,470] close[470,476|472,475] text[476,477] end=477
```

## parses: tree

```
Document[0,477]
  childNodes: Element[0,476] name="svg" name[1,4] content[40,470] startTag[0,40] endTag[470,476]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,45] value="\n    "
    childNodes[1]: Element[45,65] name="rect" selfClosing name[46,50] content[65,65] startTag[45,65]
      attributes: Attribute[51,63] name="width" value="100%" name[51,56] value[58,62]
    childNodes[2]: Text[65,70] value="\n    "
    childNodes[3]: Element[70,104] name="rect" selfClosing name[71,75] content[104,104] startTag[70,104]
      attributes[0]: Attribute[76,88] name="width" value="100%" name[76,81] value[83,87]
      attributes[1]: Attribute[89,102] name="height" value="100%" name[89,95] value[97,101]
    childNodes[4]: Text[104,109] value="\n    "
    childNodes[5]: Element[109,157] name="rect" selfClosing name[110,114] content[157,157] startTag[109,157]
      attributes[0]: Attribute[115,122] name="x" value="25%" name[115,116] value[118,121]
      attributes[1]: Attribute[123,130] name="y" value="25%" name[123,124] value[126,129]
      attributes[2]: Attribute[131,142] name="width" value="50%" name[131,136] value[138,141]
      attributes[3]: Attribute[143,155] name="height" value="50%" name[143,149] value[151,154]
    childNodes[6]: Text[157,162] value="\n    "
    childNodes[7]: Element[162,214] name="rect" selfClosing name[163,167] content[214,214] startTag[162,214]
      attributes[0]: Attribute[168,176] name="x" value="25pt" name[168,169] value[171,175]
      attributes[1]: Attribute[177,185] name="y" value="25pt" name[177,178] value[180,184]
      attributes[2]: Attribute[186,198] name="width" value="50pt" name[186,191] value[193,197]
      attributes[3]: Attribute[199,212] name="height" value="50pt" name[199,205] value[207,211]
    childNodes[8]: Text[214,219] value="\n    "
    childNodes[9]: Element[219,270] name="rect" selfClosing name[220,224] content[270,270] startTag[219,270]
      attributes[0]: Attribute[225,231] name="x" value="10" name[225,226] value[228,230]
      attributes[1]: Attribute[232,238] name="y" value="10" name[232,233] value[235,237]
      attributes[2]: Attribute[239,249] name="width" value="50" name[239,244] value[246,248]
      attributes[3]: Attribute[250,261] name="height" value="50" name[250,256] value[258,260]
      attributes[4]: Attribute[262,268] name="rx" value="4" name[262,264] value[266,267]
    childNodes[10]: Text[270,275] value="\n    "
    childNodes[11]: Element[275,324] name="rect" selfClosing name[276,280] content[324,324] startTag[275,324]
      attributes[0]: Attribute[281,286] name="x" value="0" name[281,282] value[284,285]
      attributes[1]: Attribute[287,292] name="y" value="0" name[287,288] value[290,291]
      attributes[2]: Attribute[293,303] name="width" value="20" name[293,298] value[300,302]
      attributes[3]: Attribute[304,315] name="height" value="20" name[304,310] value[312,314]
      attributes[4]: Attribute[316,322] name="ry" value="5" name[316,318] value[320,321]
    childNodes[12]: Text[324,329] value="\n    "
    childNodes[13]: Element[329,359] name="rect" selfClosing name[330,334] content[359,359] startTag[329,359]
      attributes[0]: Attribute[335,345] name="width" value="32" name[335,340] value[342,344]
      attributes[1]: Attribute[346,357] name="height" value="32" name[346,352] value[354,356]
    childNodes[14]: Text[359,364] value="\n    "
    childNodes[15]: Element[364,408] name="rect" selfClosing name[365,369] content[408,408] startTag[364,408]
      attributes[0]: Attribute[370,376] name="x" value="20" name[370,371] value[373,375]
      attributes[1]: Attribute[377,383] name="y" value="10" name[377,378] value[380,382]
      attributes[2]: Attribute[384,394] name="width" value="50" name[384,389] value[391,393]
      attributes[3]: Attribute[395,406] name="height" value="40" name[395,401] value[403,405]
    childNodes[16]: Text[408,413] value="\n    "
    childNodes[17]: Element[413,469] name="rect" selfClosing name[414,418] content[469,469] startTag[413,469]
      attributes[0]: Attribute[419,430] name="fill" value="#666" name[419,423] value[425,429]
      attributes[1]: Attribute[431,437] name="x" value="10" name[431,432] value[434,436]
      attributes[2]: Attribute[438,444] name="y" value="10" name[438,439] value[441,443]
      attributes[3]: Attribute[445,455] name="width" value="10" name[445,450] value[452,454]
      attributes[4]: Attribute[456,467] name="height" value="10" name[456,462] value[464,466]
    childNodes[18]: Text[469,470] value="\n"
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <rect width="100%"/>
    <rect width="100%" height="100%"/>
    <rect x="25%" y="25%" width="50%" height="50%"/>
    <rect x="25pt" y="25pt" width="50pt" height="50pt"/>
    <rect x="10" y="10" width="50" height="50" rx="4"/>
    <rect x="0" y="0" width="20" height="20" ry="5"/>
    <rect width="32" height="32"/>
    <rect x="20" y="10" width="50" height="40"/>
    <rect fill="#666" x="10" y="10" width="10" height="10"/>
</svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><rect width="100%"/><rect width="100%" height="100%"/><rect width="50%" height="50%" x="25%" y="25%"/><rect width="50pt" height="50pt" x="25pt" y="25pt"/><rect width="50" height="50" x="10" y="10" rx="4"/><rect width="20" height="20" ry="5"/><path d="M0 0H32V32H0"/><path d="M20 10H70V50H20"/><path d="M10 10H20V20H10" fill="#666"/></svg>
```

## prints {"print":"xmlMinify","minimizer":{"asset":"index.svg"},"collapseWhitespace":true,"sortAttributes":true,"removeMetadata":true,"removeEditorData":true,"removeEmptyAttributes":true,"removeEmptyElements":true,"shortenColors":true,"shortenNumbers":true,"shortenPathData":true,"sortSymbols":true,"convertShapes":true,"cleanupStructure":true,"mergePaths":true,"reusePaths":true,"sortDefinitions":true,"removeUnusedNamespaces":true}: minimizer

```
{}
```
