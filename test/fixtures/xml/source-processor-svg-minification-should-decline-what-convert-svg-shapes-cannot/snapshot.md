## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[49,51|53,54|52,53|54,55]" attr[56,58|60,61|59,60|61,62]" open[40,64|41,48|62,63]/ attr[70,75|77,80|76,77|80,81]" attr[82,88|90,91|89,90|91,92]" open[64,94|65,69|92,93]/ attr[100,105|107,116|106,107|116,117]" attr[118,124|126,127|125,126|127,128]" open[94,130|95,99|128,129]/ attr[136,138|140,143|139,140|143,144]" open[130,146|131,135|144,145]/ attr[152,154|156,160|155,156|160,161]" open[146,163|147,151|161,162]/ attr[169,174|176,177|175,176|177,178]" attr[179,185|187,188|186,187|188,189]" attr[190,195|197,205|196,197|205,206]" open[163,208|164,168|206,207]/ attr[214,219|221,222|220,221|222,223]" attr[224,230|232,233|231,232|233,234]" attr[235,236|238,242|237,238|242,243]" open[208,245|209,213|243,244]/ attr[253,254|256,258|255,256|258,259]" open[245,261|246,252|259,260]/ close[261,267|263,266] end=267
```

## parses: tree

```
Document[0,267]
  childNodes: Element[0,267] name="svg" name[1,4] content[40,261] startTag[0,40] endTag[261,267]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,64] name="ellipse" selfClosing name[41,48] content[64,64] startTag[40,64]
      attributes[0]: Attribute[49,55] name="rx" value="5" name[49,51] value[53,54]
      attributes[1]: Attribute[56,62] name="ry" value="5" name[56,58] value[60,61]
    childNodes[1]: Element[64,94] name="rect" selfClosing name[65,69] content[94,94] startTag[64,94]
      attributes[0]: Attribute[70,81] name="width" value="1e9" name[70,75] value[77,80]
      attributes[1]: Attribute[82,92] name="height" value="1" name[82,88] value[90,91]
    childNodes[2]: Element[94,130] name="rect" selfClosing name[95,99] content[130,130] startTag[94,130]
      attributes[0]: Attribute[100,117] name="width" value="0.0000001" name[100,105] value[107,116]
      attributes[1]: Attribute[118,128] name="height" value="1" name[118,124] value[126,127]
    childNodes[3]: Element[130,146] name="line" selfClosing name[131,135] content[146,146] startTag[130,146]
      attributes: Attribute[136,144] name="x2" value="0.3" name[136,138] value[140,143]
    childNodes[4]: Element[146,163] name="line" selfClosing name[147,151] content[163,163] startTag[146,163]
      attributes: Attribute[152,161] name="x2" value="0.25" name[152,154] value[156,160]
    childNodes[5]: Element[163,208] name="rect" selfClosing name[164,168] content[208,208] startTag[163,208]
      attributes[0]: Attribute[169,178] name="width" value="1" name[169,174] value[176,177]
      attributes[1]: Attribute[179,189] name="height" value="1" name[179,185] value[187,188]
      attributes[2]: Attribute[190,206] name="style" value="fill:red" name[190,195] value[197,205]
    childNodes[6]: Element[208,245] name="rect" selfClosing name[209,213] content[245,245] startTag[208,245]
      attributes[0]: Attribute[214,223] name="width" value="1" name[214,219] value[221,222]
      attributes[1]: Attribute[224,234] name="height" value="1" name[224,230] value[232,233]
      attributes[2]: Attribute[235,243] name="d" value="M0 0" name[235,236] value[238,242]
    childNodes[7]: Element[245,261] name="circle" selfClosing name[246,252] content[261,261] startTag[245,261]
      attributes: Attribute[253,259] name="r" value="5%" name[253,254] value[256,258]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><ellipse rx="5" ry="5"/><rect width="1e9" height="1"/><rect width="0.0000001" height="1"/><line x2="0.3"/><line x2="0.25"/><rect width="1" height="1" style="fill:red"/><rect width="1" height="1" d="M0 0"/><circle r="5%"/></svg>
```

## prints {"mode":"minify","convertSvgShapes":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><circle r="5"/><rect width="1e9" height="1"/><rect width="0.0000001" height="1"/><line x2="0.3"/><line x2="0.25"/><rect width="1" height="1" style="fill:red"/><rect width="1" height="1" d="M0 0"/><circle r="5%"/></svg>
```
