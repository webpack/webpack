## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,103|91,92|103,104]" open[0,105|1,4] text[105,110] attr[118,120|122,130|121,122|130,131]" attr[132,136|138,141|137,138|141,142]" attr[143,145|147,149|146,147|149,150]" attr[151,153|155,157|154,155|157,158]" attr[159,160|162,164|161,162|164,165]" open[110,167|111,117|165,166]/ text[167,172] attr[178,180|182,190|181,182|190,191]" attr[192,196|198,202|197,198|202,203]" attr[204,205|207,210|206,207|210,211]" attr[212,213|215,217|214,215|217,218]" attr[219,224|226,229|225,226|229,230]" attr[231,237|239,242|238,239|242,243]" open[172,245|173,177|243,244]/ text[245,250] attr[256,258|260,271|259,260|271,272]" attr[273,280|282,293|281,282|293,294]" open[250,296|251,255|294,295]/ text[296,301] attr[307,309|311,322|310,311|322,323]" attr[324,331|333,346|332,333|346,347]" open[301,349|302,306|347,348]/ text[349,350] close[350,356|352,355] text[356,357] end=357
```

## parses: tree

```
Document[0,357]
  childNodes: Element[0,356] name="svg" name[1,4] content[105,350] startTag[0,105] endTag[350,356]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,104] name="viewBox" value="0 0 230 120" name[83,90] value[92,103]
    childNodes[0]: Text[105,110] value="\n    "
    childNodes[1]: Element[110,167] name="circle" selfClosing name[111,117] content[167,167] startTag[110,167]
      attributes[0]: Attribute[118,131] name="id" value="garbage1" name[118,120] value[122,130]
      attributes[1]: Attribute[132,142] name="fill" value="red" name[132,136] value[138,141]
      attributes[2]: Attribute[143,150] name="cx" value="60" name[143,145] value[147,149]
      attributes[3]: Attribute[151,158] name="cy" value="60" name[151,153] value[155,157]
      attributes[4]: Attribute[159,165] name="r" value="50" name[159,160] value[162,164]
    childNodes[2]: Text[167,172] value="\n    "
    childNodes[3]: Element[172,245] name="rect" selfClosing name[173,177] content[245,245] startTag[172,245]
      attributes[0]: Attribute[178,191] name="id" value="garbage2" name[178,180] value[182,190]
      attributes[1]: Attribute[192,203] name="fill" value="blue" name[192,196] value[198,202]
      attributes[2]: Attribute[204,211] name="x" value="120" name[204,205] value[207,210]
      attributes[3]: Attribute[212,218] name="y" value="10" name[212,213] value[215,217]
      attributes[4]: Attribute[219,230] name="width" value="100" name[219,224] value[226,229]
      attributes[5]: Attribute[231,243] name="height" value="100" name[231,237] value[239,242]
    childNodes[4]: Text[245,250] value="\n    "
    childNodes[5]: Element[250,296] name="view" selfClosing name[251,255] content[296,296] startTag[250,296]
      attributes[0]: Attribute[256,272] name="id" value="xyzgarbage1" name[256,258] value[260,271]
      attributes[1]: Attribute[273,294] name="viewBox" value="0 0 120 120" name[273,280] value[282,293]
    childNodes[6]: Text[296,301] value="\n    "
    childNodes[7]: Element[301,349] name="view" selfClosing name[302,306] content[349,349] startTag[301,349]
      attributes[0]: Attribute[307,323] name="id" value="xyzgarbage2" name[307,309] value[311,322]
      attributes[1]: Attribute[324,347] name="viewBox" value="110 0 120 120" name[324,331] value[333,346]
    childNodes[8]: Text[349,350] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  viewBox="0 0 230 120"
>
    <circle id="garbage1" fill="red" cx="60" cy="60" r="50"/>
    <rect id="garbage2" fill="blue" x="120" y="10" width="100" height="100"/>
    <view id="xyzgarbage1" viewBox="0 0 120 120"/>
    <view id="xyzgarbage2" viewBox="110 0 120 120"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"convertSvgShapes":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true}: code

```
<svg viewBox="0 0 230 120" xmlns="http://www.w3.org/2000/svg"><circle id="garbage1" fill="red" cx="60" cy="60" r="50"/><path id="garbage2" fill="blue" d="M120 10H220V110H120z"/><view id="xyzgarbage1" viewBox="0 0 120 120"/><view id="xyzgarbage2" viewBox="110 0 120 120"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 230 120">
    <circle id="garbage1" fill="red" cx="60" cy="60" r="50"/>
    <rect id="garbage2" fill="blue" x="120" y="10" width="100" height="100"/>
    <view id="xyzgarbage1" viewBox="0 0 120 120"/>
    <view id="xyzgarbage2" viewBox="110 0 120 120"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 230 120">
    <circle id="garbage1" fill="red" cx="60" cy="60" r="50"/>
    <rect id="garbage2" fill="blue" x="120" y="10" width="100" height="100"/>
    <view id="xyzgarbage1" viewBox="0 0 120 120"/>
    <view id="xyzgarbage2" viewBox="110 0 120 120"/>
</svg>

```
