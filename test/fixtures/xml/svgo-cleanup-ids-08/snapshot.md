## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,51|53,81|52,53|81,82]" attr[83,90|92,103|91,92|103,104]" open[0,105|1,4] text[105,110] attr[118,120|122,131|121,122|131,132]" attr[133,137|139,142|138,139|142,143]" attr[144,146|148,150|147,148|150,151]" attr[152,154|156,158|155,156|158,159]" attr[160,161|163,165|162,163|165,166]" open[110,168|111,117|166,167]/ text[168,173] attr[179,181|183,190|182,183|190,191]" attr[192,196|198,202|197,198|202,203]" attr[204,205|207,210|206,207|210,211]" attr[212,213|215,217|214,215|217,218]" attr[219,224|226,229|225,226|229,230]" attr[231,237|239,242|238,239|242,243]" open[173,245|174,178|243,244]/ text[245,250] attr[256,258|260,266|259,260|266,267]" attr[268,275|277,288|276,277|288,289]" open[250,291|251,255|289,290]/ text[291,296] attr[302,304|306,310|305,306|310,311]" attr[312,319|321,334|320,321|334,335]" open[296,337|297,301|335,336]/ text[337,338] close[338,344|340,343] text[344,345] end=345
```

## parses: tree

```
Document[0,345]
  childNodes: Element[0,344] name="svg" name[1,4] content[105,338] startTag[0,105] endTag[338,344]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,82] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[40,51] value[53,81]
    attributes[2]: Attribute[83,104] name="viewBox" value="0 0 230 120" name[83,90] value[92,103]
    childNodes[0]: Text[105,110] value="\n    "
    childNodes[1]: Element[110,168] name="circle" selfClosing name[111,117] content[168,168] startTag[110,168]
      attributes[0]: Attribute[118,132] name="id" value="circle001" name[118,120] value[122,131]
      attributes[1]: Attribute[133,143] name="fill" value="red" name[133,137] value[139,142]
      attributes[2]: Attribute[144,151] name="cx" value="60" name[144,146] value[148,150]
      attributes[3]: Attribute[152,159] name="cy" value="60" name[152,154] value[156,158]
      attributes[4]: Attribute[160,166] name="r" value="50" name[160,161] value[163,165]
    childNodes[2]: Text[168,173] value="\n    "
    childNodes[3]: Element[173,245] name="rect" selfClosing name[174,178] content[245,245] startTag[173,245]
      attributes[0]: Attribute[179,191] name="id" value="rect001" name[179,181] value[183,190]
      attributes[1]: Attribute[192,203] name="fill" value="blue" name[192,196] value[198,202]
      attributes[2]: Attribute[204,211] name="x" value="120" name[204,205] value[207,210]
      attributes[3]: Attribute[212,218] name="y" value="10" name[212,213] value[215,217]
      attributes[4]: Attribute[219,230] name="width" value="100" name[219,224] value[226,229]
      attributes[5]: Attribute[231,243] name="height" value="100" name[231,237] value[239,242]
    childNodes[4]: Text[245,250] value="\n    "
    childNodes[5]: Element[250,291] name="view" selfClosing name[251,255] content[291,291] startTag[250,291]
      attributes[0]: Attribute[256,267] name="id" value="circle" name[256,258] value[260,266]
      attributes[1]: Attribute[268,289] name="viewBox" value="0 0 120 120" name[268,275] value[277,288]
    childNodes[6]: Text[291,296] value="\n    "
    childNodes[7]: Element[296,337] name="view" selfClosing name[297,301] content[337,337] startTag[296,337]
      attributes[0]: Attribute[302,311] name="id" value="rect" name[302,304] value[306,310]
      attributes[1]: Attribute[312,335] name="viewBox" value="110 0 120 120" name[312,319] value[321,334]
    childNodes[8]: Text[337,338] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  viewBox="0 0 230 120"
>
    <circle id="circle001" fill="red" cx="60" cy="60" r="50"/>
    <rect id="rect001" fill="blue" x="120" y="10" width="100" height="100"/>
    <view id="circle" viewBox="0 0 120 120"/>
    <view id="rect" viewBox="110 0 120 120"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"convertSvgShapes":true,"sortAttributes":true,"removeUnusedSvgNamespaces":true}: code

```
<svg viewBox="0 0 230 120" xmlns="http://www.w3.org/2000/svg"><circle id="circle001" fill="red" cx="60" cy="60" r="50"/><path id="rect001" fill="blue" d="M120 10H220V110H120z"/><view id="circle" viewBox="0 0 120 120"/><view id="rect" viewBox="110 0 120 120"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 230 120">
    <circle id="circle001" fill="red" cx="60" cy="60" r="50"/>
    <rect id="rect001" fill="blue" x="120" y="10" width="100" height="100"/>
    <view id="circle" viewBox="0 0 120 120"/>
    <view id="rect" viewBox="110 0 120 120"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 230 120">
    <circle id="circle001" fill="red" cx="60" cy="60" r="50"/>
    <rect id="rect001" fill="blue" x="120" y="10" width="100" height="100"/>
    <view id="circle" viewBox="0 0 120 120"/>
    <view id="rect" viewBox="110 0 120 120"/>
</svg>

```
