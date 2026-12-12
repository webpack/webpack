## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,42] attr[48,49|51,75|50,51|75,76]" open[42,78|43,47|76,77]/ text[78,80] attr[86,87|89,181|88,89|181,182]" open[80,184|81,85|182,183]/ text[184,186] attr[192,193|195,292|194,195|292,293]" open[186,295|187,191|293,294]/ text[295,297] attr[303,304|306,358|305,306|358,359]" open[297,361|298,302|359,360]/ text[361,363] attr[369,370|372,392|371,372|392,393]" open[363,395|364,368|393,394]/ text[395,396] close[396,402|398,401] text[402,403] end=403
```

## parses: tree

```
Document[0,403]
  childNodes: Element[0,402] name="svg" name[1,4] content[40,396] startTag[0,40] endTag[396,402]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,42] value="\n\t"
    childNodes[1]: Element[42,78] name="path" selfClosing name[43,47] content[78,78] startTag[42,78]
      attributes: Attribute[48,76] name="d" value="M0 0C2.761 0 5 2.239 5 5" name[48,49] value[51,75]
    childNodes[2]: Text[78,80] value="\n\t"
    childNodes[3]: Element[80,184] name="path" selfClosing name[81,85] content[184,184] startTag[80,184]
      attributes: Attribute[86,182] name="d" value="M7.234 19.474C6.562 19.811 5.803 20 5 20c-2.761 0-5-2.239-5-5 0-1.767 0.917-3.32 2.301-4.209" name[86,87] value[89,181]
    childNodes[4]: Text[184,186] value="\n\t"
    childNodes[5]: Element[186,295] name="path" selfClosing name[187,191] content[295,295] startTag[186,295]
      attributes: Attribute[192,293] name="d" value="M1.5,13.4561 C1.5,15.3411 3.033,16.8751 4.918,16.8751 C6.478,16.8751 7.84,15.8201 8.229,14.3101 Z" name[192,193] value[195,292]
    childNodes[6]: Text[295,297] value="\n\t"
    childNodes[7]: Element[297,361] name="path" selfClosing name[298,302] content[361,361] startTag[297,361]
      attributes: Attribute[303,359] name="d" value="M13.4 6.62c0-2.5-1.98-4.57-4.4-4.57S4.6 4.1 4.6 6.62" name[303,304] value[306,358]
    childNodes[8]: Text[361,363] value="\n\t"
    childNodes[9]: Element[363,395] name="path" selfClosing name[364,368] content[395,395] startTag[363,395]
      attributes: Attribute[369,393] name="d" value="M0 0C4 17.5 8 0 12 0" name[369,370] value[372,392]
    childNodes[10]: Text[395,396] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M0 0C2.761 0 5 2.239 5 5"/>
	<path
  d="M7.234 19.474C6.562 19.811 5.803 20 5 20c-2.761 0-5-2.239-5-5 0-1.767 0.917-3.32 2.301-4.209"
/>
	<path
  d="M1.5,13.4561 C1.5,15.3411 3.033,16.8751 4.918,16.8751 C6.478,16.8751 7.84,15.8201 8.229,14.3101 Z"
/>
	<path d="M13.4 6.62c0-2.5-1.98-4.57-4.4-4.57S4.6 4.1 4.6 6.62"/>
	<path d="M0 0C4 17.5 8 0 12 0"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"convertSvgCurvesToArcs":"loose"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="m0 0a5 5 0 015 5"/><path d="m7.234 19.474a5.001 5.001 0 01-4.933-8.683"/><path d="m1.5 13.456a3.418 3.418 0 006.729.854z"/><path d="M13.4 6.62c0-2.5-1.98-4.57-4.4-4.57S4.6 4.1 4.6 6.62"/><path d="M0 0c4 17.5 8 0 12 0"/></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgPathData":true,"convertSvgCurvesToArcs":"loose","svgPrecision":0}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="m0 0"/><path d="m7 19a5 5 0 01-5-8"/><path d="m2 13a3 3 0 006 1"/><path d="m13 7-4-5-4 5"/><path d="m0 0q6 13 12 0"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M0 0C2.761 0 5 2.239 5 5"/>
	<path d="M7.234 19.474C6.562 19.811 5.803 20 5 20c-2.761 0-5-2.239-5-5 0-1.767 0.917-3.32 2.301-4.209"/>
	<path d="M1.5,13.4561 C1.5,15.3411 3.033,16.8751 4.918,16.8751 C6.478,16.8751 7.84,15.8201 8.229,14.3101 Z"/>
	<path d="M13.4 6.62c0-2.5-1.98-4.57-4.4-4.57S4.6 4.1 4.6 6.62"/>
	<path d="M0 0C4 17.5 8 0 12 0"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
	<path d="M0 0C2.761 0 5 2.239 5 5"/>
	<path d="M7.234 19.474C6.562 19.811 5.803 20 5 20c-2.761 0-5-2.239-5-5 0-1.767 0.917-3.32 2.301-4.209"/>
	<path d="M1.5,13.4561 C1.5,15.3411 3.033,16.8751 4.918,16.8751 C6.478,16.8751 7.84,15.8201 8.229,14.3101 Z"/>
	<path d="M13.4 6.62c0-2.5-1.98-4.57-4.4-4.57S4.6 4.1 4.6 6.62"/>
	<path d="M0 0C4 17.5 8 0 12 0"/>
</svg>

```
