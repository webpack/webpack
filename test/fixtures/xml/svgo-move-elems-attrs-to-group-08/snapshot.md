## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,65] open[65,71|66,70] text[71,80] attr[88,90|92,93|91,92|93,94]" attr[95,96|98,100|97,98|100,101]" attr[102,103|105,107|104,105|107,108]" attr[109,114|116,118|115,116|118,119]" attr[120,126|128,130|127,128|130,131]" attr[132,143|145,159|144,145|159,160]" open[80,161|81,87] text[161,174] attr[190,202|204,207|203,204|207,208]" open[174,210|175,189|208,209]/ text[210,219] close[219,228|221,227] text[228,233] close[233,240|235,239] text[240,245] attr[248,254|256,263|255,256|263,264]" open[245,265|246,247] text[265,274] attr[280,281|283,285|282,283|285,286]" attr[287,288|290,292|289,290|292,293]" attr[294,299|301,303|300,301|303,304]" attr[305,311|313,314|312,313|314,315]" attr[316,318|320,321|319,320|321,322]" attr[323,332|334,353|333,334|353,354]" open[274,356|275,279|354,355]/ text[356,365] attr[371,372|374,376|373,374|376,377]" attr[378,379|381,383|380,381|383,384]" attr[385,390|392,394|391,392|394,395]" attr[396,402|404,405|403,404|405,406]" attr[407,409|411,412|410,411|412,413]" attr[414,423|425,444|424,425|444,445]" open[365,447|366,370|445,446]/ text[447,452] close[452,456|454,455] text[456,457] close[457,463|459,462] text[463,464] end=464
```

## parses: tree

```
Document[0,464]
  childNodes: Element[0,463] name="svg" name[1,4] content[60,457] startTag[0,60] endTag[457,463]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 32 32" name[40,47] value[49,58]
    childNodes[0]: Text[60,65] value="\n    "
    childNodes[1]: Element[65,240] name="defs" name[66,70] content[71,233] startTag[65,71] endTag[233,240]
      childNodes[0]: Text[71,80] value="\n        "
      childNodes[1]: Element[80,228] name="filter" name[81,87] content[161,219] startTag[80,161] endTag[219,228]
        attributes[0]: Attribute[88,94] name="id" value="a" name[88,90] value[92,93]
        attributes[1]: Attribute[95,101] name="x" value="17" name[95,96] value[98,100]
        attributes[2]: Attribute[102,108] name="y" value="13" name[102,103] value[105,107]
        attributes[3]: Attribute[109,119] name="width" value="12" name[109,114] value[116,118]
        attributes[4]: Attribute[120,131] name="height" value="10" name[120,126] value[128,130]
        attributes[5]: Attribute[132,160] name="filterUnits" value="userSpaceOnUse" name[132,143] value[145,159]
        childNodes[0]: Text[161,174] value="\n            "
        childNodes[1]: Element[174,210] name="feGaussianBlur" selfClosing name[175,189] content[210,210] startTag[174,210]
          attributes: Attribute[190,208] name="stdDeviation" value=".01" name[190,202] value[204,207]
        childNodes[2]: Text[210,219] value="\n        "
      childNodes[2]: Text[228,233] value="\n    "
    childNodes[2]: Text[240,245] value="\n    "
    childNodes[3]: Element[245,456] name="g" name[246,247] content[265,452] startTag[245,265] endTag[452,456]
      attributes: Attribute[248,264] name="filter" value="url(#a)" name[248,254] value[256,263]
      childNodes[0]: Text[265,274] value="\n        "
      childNodes[1]: Element[274,356] name="rect" selfClosing name[275,279] content[356,356] startTag[274,356]
        attributes[0]: Attribute[280,286] name="x" value="19" name[280,281] value[283,285]
        attributes[1]: Attribute[287,293] name="y" value="12" name[287,288] value[290,292]
        attributes[2]: Attribute[294,304] name="width" value="14" name[294,299] value[301,303]
        attributes[3]: Attribute[305,315] name="height" value="6" name[305,311] value[313,314]
        attributes[4]: Attribute[316,322] name="rx" value="3" name[316,318] value[320,321]
        attributes[5]: Attribute[323,354] name="transform" value="rotate(31 19 12.79)" name[323,332] value[334,353]
      childNodes[2]: Text[356,365] value="\n        "
      childNodes[3]: Element[365,447] name="rect" selfClosing name[366,370] content[447,447] startTag[365,447]
        attributes[0]: Attribute[371,377] name="x" value="19" name[371,372] value[374,376]
        attributes[1]: Attribute[378,384] name="y" value="12" name[378,379] value[381,383]
        attributes[2]: Attribute[385,395] name="width" value="14" name[385,390] value[392,394]
        attributes[3]: Attribute[396,406] name="height" value="6" name[396,402] value[404,405]
        attributes[4]: Attribute[407,413] name="rx" value="3" name[407,409] value[411,412]
        attributes[5]: Attribute[414,445] name="transform" value="rotate(31 19 12.79)" name[414,423] value[425,444]
      childNodes[4]: Text[447,452] value="\n    "
    childNodes[4]: Text[456,457] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <defs>
        <filter
  id="a" x="17" y="13" width="12" height="10" filterUnits="userSpaceOnUse"
>
            <feGaussianBlur stdDeviation=".01"/>
        </filter>
    </defs>
    <g filter="url(#a)">
        <rect
  x="19" y="12" width="14" height="6" rx="3" transform="rotate(31 19 12.79)"
/>
        <rect
  x="19" y="12" width="14" height="6" rx="3" transform="rotate(31 19 12.79)"
/>
    </g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true,"sortAttributes":true}: code

```
<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><filter height="10" width="12" x="17" y="13" filterUnits="userSpaceOnUse" id="a"><feGaussianBlur stdDeviation=".01"/></filter><g filter="url(#a)"><rect height="6" width="14" x="19" y="12" rx="3" transform="rotate(31 19 12.79)"/><rect height="6" width="14" x="19" y="12" rx="3" transform="rotate(31 19 12.79)"/></g></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <defs>
        <filter id="a" x="17" y="13" width="12" height="10" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation=".01"/>
        </filter>
    </defs>
    <g filter="url(#a)">
        <rect x="19" y="12" width="14" height="6" rx="3" transform="rotate(31 19 12.79)"/>
        <rect x="19" y="12" width="14" height="6" rx="3" transform="rotate(31 19 12.79)"/>
    </g>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
    <defs>
        <filter id="a" x="17" y="13" width="12" height="10" filterUnits="userSpaceOnUse">
            <feGaussianBlur stdDeviation=".01"/>
        </filter>
    </defs>
    <g filter="url(#a)">
        <rect x="19" y="12" width="14" height="6" rx="3" transform="rotate(31 19 12.79)"/>
        <rect x="19" y="12" width="14" height="6" rx="3" transform="rotate(31 19 12.79)"/>
    </g>
</svg>

```
