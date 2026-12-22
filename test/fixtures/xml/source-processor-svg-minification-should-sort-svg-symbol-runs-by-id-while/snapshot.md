## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] open[40,46|41,45] attr[54,56|58,59|57,58|59,60]" open[46,61|47,53] attr[67,68|70,78|69,70|78,79]" open[61,81|62,66|79,80]/ close[81,90|83,89] text[90,92] attr[100,102|104,105|103,104|105,106]" open[92,107|93,99] attr[115,116|118,119|117,118|119,120]" open[107,122|108,114|120,121]/ close[122,131|124,130] attr[139,141|143,144|142,143|144,145]" open[131,147|132,138|145,146]/ close[147,154|149,153] attr[159,163|165,167|164,165|167,168]" open[154,170|155,158|168,169]/ attr[178,180|182,183|181,182|183,184]" open[170,186|171,177|184,185]/ comment[186,200|190,197|186,190]<!-- attr[208,210|212,213|211,212|213,214]" open[200,216|201,207|214,215]/ open[216,222|217,221] text[222,226] close[226,233|228,232] attr[241,243|245,246|244,245|246,247]" open[233,249|234,240|247,248]/ attr[257,259|261,262|260,261|262,263]" open[249,265|250,256|263,264]/ close[265,271|267,270] end=271
```

## parses: tree

```
Document[0,271]
  childNodes: Element[0,271] name="svg" name[1,4] content[40,265] startTag[0,40] endTag[265,271]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,154] name="defs" name[41,45] content[46,147] startTag[40,46] endTag[147,154]
      childNodes[0]: Element[46,90] name="symbol" name[47,53] content[61,81] startTag[46,61] endTag[81,90]
        attributes: Attribute[54,60] name="id" value="z" name[54,56] value[58,59]
        childNodes: Element[61,81] name="path" selfClosing name[62,66] content[81,81] startTag[61,81]
          attributes: Attribute[67,79] name="d" value="M0 0L1 1" name[67,68] value[70,78]
      childNodes[1]: Text[90,92] value=" \n"
      childNodes[2]: Element[92,131] name="symbol" name[93,99] content[107,122] startTag[92,107] endTag[122,131]
        attributes: Attribute[100,106] name="id" value="a" name[100,102] value[104,105]
        childNodes: Element[107,122] name="circle" selfClosing name[108,114] content[122,122] startTag[107,122]
          attributes: Attribute[115,120] name="r" value="2" name[115,116] value[118,119]
      childNodes[3]: Element[131,147] name="symbol" selfClosing name[132,138] content[147,147] startTag[131,147]
        attributes: Attribute[139,145] name="id" value="m" name[139,141] value[143,144]
    childNodes[1]: Element[154,170] name="use" selfClosing name[155,158] content[170,170] startTag[154,170]
      attributes: Attribute[159,168] name="href" value="#z" name[159,163] value[165,167]
    childNodes[2]: Element[170,186] name="symbol" selfClosing name[171,177] content[186,186] startTag[170,186]
      attributes: Attribute[178,184] name="id" value="c" name[178,180] value[182,183]
    childNodes[3]: Comment[186,200] value=" inert "
    childNodes[4]: Element[200,216] name="symbol" selfClosing name[201,207] content[216,216] startTag[200,216]
      attributes: Attribute[208,214] name="id" value="b" name[208,210] value[212,213]
    childNodes[5]: Element[216,233] name="text" name[217,221] content[222,226] startTag[216,222] endTag[226,233]
      childNodes: Text[222,226] value="keep"
    childNodes[6]: Element[233,249] name="symbol" selfClosing name[234,240] content[249,249] startTag[233,249]
      attributes: Attribute[241,247] name="id" value="e" name[241,243] value[245,246]
    childNodes[7]: Element[249,265] name="symbol" selfClosing name[250,256] content[265,265] startTag[249,265]
      attributes: Attribute[257,263] name="id" value="d" name[257,259] value[261,262]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><symbol id="z"><path d="M0 0L1 1"/></symbol> 
<symbol id="a"><circle r="2"/></symbol><symbol id="m"/></defs><use href="#z"/><symbol id="c"/><!-- inert --><symbol id="b"/><text>keep</text><symbol id="e"/><symbol id="d"/></svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><symbol id="z"><path d="M0 0L1 1"/></symbol> 
<symbol id="a"><circle r="2"/></symbol><symbol id="m"/></defs><use href="#z"/><symbol id="c"/><symbol id="b"/><text>keep</text><symbol id="e"/><symbol id="d"/></svg>
```

## prints {"mode":"minify","sortSvgSymbols":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><symbol id="a"><circle r="2"/></symbol> 
<symbol id="m"/><symbol id="z"><path d="M0 0L1 1"/></symbol></defs><use href="#z"/><symbol id="b"/><symbol id="c"/><text>keep</text><symbol id="d"/><symbol id="e"/></svg>
```

## prints {"mode":"minify","sortSvgSymbols":true,"print":"processAsync"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><symbol id="a"><circle r="2"/></symbol> 
<symbol id="m"/><symbol id="z"><path d="M0 0L1 1"/></symbol></defs><use href="#z"/><symbol id="b"/><symbol id="c"/><text>keep</text><symbol id="d"/><symbol id="e"/></svg>
```

## prints {"mode":"minify","sortSvgSymbols":false}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><symbol id="z"><path d="M0 0L1 1"/></symbol> 
<symbol id="a"><circle r="2"/></symbol><symbol id="m"/></defs><use href="#z"/><symbol id="c"/><symbol id="b"/><text>keep</text><symbol id="e"/><symbol id="d"/></svg>
```
