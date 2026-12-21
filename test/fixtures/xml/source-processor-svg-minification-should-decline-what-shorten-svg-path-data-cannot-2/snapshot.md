## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,61|48,49|61,62]" open[40,64|41,45|62,63]/ attr[70,71|73,83|72,73|83,84]" open[64,86|65,69|84,85]/ attr[92,93|95,109|94,95|109,110]" open[86,112|87,91|110,111]/ attr[118,119|121,145|120,121|145,146]" open[112,148|113,117|146,147]/ attr[154,155|157,181|156,157|181,182]" open[148,184|149,153|182,183]/ attr[190,191|193,209|192,193|209,210]" open[184,212|185,189|210,211]/ attr[218,219|221,237|220,221|237,238]" open[212,240|213,217|238,239]/ attr[246,247|249,277|248,249|277,278]" open[240,280|241,245|278,279]/ close[280,286|282,285] end=286
```

## parses: tree

```
Document[0,286]
  childNodes: Element[0,286] name="svg" name[1,4] content[40,280] startTag[0,40] endTag[280,286]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,64] name="path" selfClosing name[41,45] content[64,64] startTag[40,64]
      attributes: Attribute[46,62] name="d" value="M0 0L0.1 0.1" name[46,47] value[49,61]
    childNodes[1]: Element[64,86] name="path" selfClosing name[65,69] content[86,86] startTag[64,86]
      attributes: Attribute[70,84] name="d" value="M1e7 0L0 0" name[70,71] value[73,83]
    childNodes[2]: Element[86,112] name="path" selfClosing name[87,91] content[112,112] startTag[86,112]
      attributes: Attribute[92,110] name="d" value="M0 0L1e7 0l1 0" name[92,93] value[95,109]
    childNodes[3]: Element[112,148] name="path" selfClosing name[113,117] content[148,148] startTag[112,148]
      attributes: Attribute[118,146] name="d" value="M0 0C1 1 2 2 3 3S5 5 6 6" name[118,119] value[121,145]
    childNodes[4]: Element[148,184] name="path" selfClosing name[149,153] content[184,184] startTag[148,184]
      attributes: Attribute[154,182] name="d" value="M0 0c1 1 2 2 3 3s1 1 2 2" name[154,155] value[157,181]
    childNodes[5]: Element[184,212] name="path" selfClosing name[185,189] content[212,212] startTag[184,212]
      attributes: Attribute[190,210] name="d" value="M0 0Q1 1 2 2t2 2" name[190,191] value[193,209]
    childNodes[6]: Element[212,240] name="path" selfClosing name[213,217] content[240,240] startTag[212,240]
      attributes: Attribute[218,238] name="d" value="M0 0Q1 1 2 2T4 4" name[218,219] value[221,237]
    childNodes[7]: Element[240,280] name="path" selfClosing name[241,245] content[280,280] startTag[240,280]
      attributes: Attribute[246,278] name="d" value="M0 0C1 1 2 2 3 3C4 4 5 5 6 6" name[246,247] value[249,277]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0L0.1 0.1"/><path d="M1e7 0L0 0"/><path d="M0 0L1e7 0l1 0"/><path d="M0 0C1 1 2 2 3 3S5 5 6 6"/><path d="M0 0c1 1 2 2 3 3s1 1 2 2"/><path d="M0 0Q1 1 2 2t2 2"/><path d="M0 0Q1 1 2 2T4 4"/><path d="M0 0C1 1 2 2 3 3C4 4 5 5 6 6"/></svg>
```

## prints {"mode":"minify","shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0"/><path d="M1e7 0H0"/><path d="M0 0H1e7h1"/><path d="M0 0c1 1 2 2 3 3s2 2 3 3"/><path d="M0 0c1 1 2 2 3 3s1 1 2 2"/><path d="M0 0q1 1 2 2t2 2"/><path d="M0 0q1 1 2 2t2 2"/><path d="M0 0c1 1 2 2 3 3s2 2 3 3"/></svg>
```
