## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[46,47|49,67|48,49|67,68]" open[40,70|41,45|68,69]/ attr[76,77|79,97|78,79|97,98]" open[70,100|71,75|98,99]/ attr[106,107|109,121|108,109|121,122]" open[100,124|101,105|122,123]/ attr[130,131|133,155|132,133|155,156]" open[124,158|125,129|156,157]/ attr[164,165|167,195|166,167|195,196]" open[158,198|159,163|196,197]/ attr[204,205|207,237|206,207|237,238]" open[198,240|199,203|238,239]/ attr[246,247|249,278|248,249|278,279]" open[240,281|241,245|279,280]/ close[281,287|283,286] end=287
```

## parses: tree

```
Document[0,287]
  childNodes: Element[0,287] name="svg" name[1,4] content[40,281] startTag[0,40] endTag[281,287]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,70] name="path" selfClosing name[41,45] content[70,70] startTag[40,70]
      attributes: Attribute[46,68] name="d" value="M0.5 0.25L0.75 0.5" name[46,47] value[49,67]
    childNodes[1]: Element[70,100] name="path" selfClosing name[71,75] content[100,100] startTag[70,100]
      attributes: Attribute[76,98] name="d" value="M600000 0l600000 0" name[76,77] value[79,97]
    childNodes[2]: Element[100,124] name="path" selfClosing name[101,105] content[124,124] startTag[100,124]
      attributes: Attribute[106,122] name="d" value="M1 1L0.1 0.3" name[106,107] value[109,121]
    childNodes[3]: Element[124,158] name="path" selfClosing name[125,129] content[158,158] startTag[124,158]
      attributes: Attribute[130,156] name="d" value="M600000 0l600000 0L0 0" name[130,131] value[133,155]
    childNodes[4]: Element[158,198] name="path" selfClosing name[159,163] content[198,198] startTag[158,198]
      attributes: Attribute[164,196] name="d" value="M0 0C1 1 2 2 3 3c1 1 5 5 6 6" name[164,165] value[167,195]
    childNodes[5]: Element[198,240] name="path" selfClosing name[199,203] content[240,240] startTag[198,240]
      attributes: Attribute[204,238] name="d" value="M1000000 0c1 1 2 2 3 3s1 1 2 2" name[204,205] value[207,237]
    childNodes[6]: Element[240,281] name="path" selfClosing name[241,245] content[281,281] startTag[240,281]
      attributes: Attribute[246,279] name="d" value="M0 0Q-1000000 0 1000000 0T5 5" name[246,247] value[249,278]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M0.5 0.25L0.75 0.5"/><path d="M600000 0l600000 0"/><path d="M1 1L0.1 0.3"/><path d="M600000 0l600000 0L0 0"/><path d="M0 0C1 1 2 2 3 3c1 1 5 5 6 6"/><path d="M1000000 0c1 1 2 2 3 3s1 1 2 2"/><path d="M0 0Q-1000000 0 1000000 0T5 5"/></svg>
```

## prints {"mode":"minify","shortenSvgPathData":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M.5.25"/><path d="M600000 0"/><path d="M1 1"/><path d="M600000 0h600000H0"/><path d="M0 0c1 1 2 2 3 3s5 5 6 6"/><path d="M1000000 0c1 1 2 2 3 3s1 1 2 2"/><path d="M0 0Q-1000000 0 1000000 0T5 5"/></svg>
```
