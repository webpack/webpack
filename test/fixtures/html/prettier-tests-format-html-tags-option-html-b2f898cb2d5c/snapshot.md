## tokenizes: tokens

```
open[0,8|1,7] open[8,16|9,15] text[16,20] close[20,29|22,28] open[29,37|30,36] text[37,42] close[42,51|44,50] attr[61,66|68,74|67,68|74,75]" open[51,76|52,60] open[76,84|77,83] text[84,93] close[93,102|95,101] open[102,110|103,109] text[110,120] close[120,129|122,128] close[129,140|131,139] close[140,149|142,148] text[149,150] attr[157,161|162,168] open[150,169|151,156] text[169,170] attr[180,182|183,189] open[170,190|171,179] open[190,198|191,197] text[198,202] close[202,211|204,210] open[211,219|212,218] text[219,224] close[224,233|226,232] close[233,244|235,243] text[244,245] end=245
```

## parses: tree

```
Document[0,245]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,149] name="select" name[1,7] content[8,140] startTag[0,8] endTag[140,149]
        childNodes[0]: Element[8,29] name="option" name[9,15] content[16,20] startTag[8,16] endTag[20,29]
          childNodes: Text[16,20] value="Blue"
        childNodes[1]: Element[29,51] name="option" name[30,36] content[37,42] startTag[29,37] endTag[42,51]
          childNodes: Text[37,42] value="Green"
        childNodes[2]: Element[51,140] name="optgroup" name[52,60] content[76,129] startTag[51,76] endTag[129,140]
          attributes: Attribute[61,75] name="label" value="Darker" name[61,66] value[68,74]
          childNodes[0]: Element[76,102] name="option" name[77,83] content[84,93] startTag[76,84] endTag[93,102]
            childNodes: Text[84,93] value="Dark Blue"
          childNodes[1]: Element[102,129] name="option" name[103,109] content[110,120] startTag[102,110] endTag[120,129]
            childNodes: Text[110,120] value="Dark Green"
      childNodes[1]: Text[149,150] value="\n"
      childNodes[2]: Element[150,169] name="input" selfClosing name[151,156] content[169,169] startTag[150,169]
        attributes: Attribute[157,168] name="list" value="colors" name[157,161] value[162,168]
      childNodes[3]: Text[169,170] value="\n"
      childNodes[4]: Element[170,244] name="datalist" name[171,179] content[190,233] startTag[170,190] endTag[233,244]
        attributes: Attribute[180,189] name="id" value="colors" name[180,182] value[183,189]
        childNodes[0]: Element[190,211] name="option" name[191,197] content[198,202] startTag[190,198] endTag[202,211]
          childNodes: Text[198,202] value="Blue"
        childNodes[1]: Element[211,233] name="option" name[212,218] content[219,224] startTag[211,219] endTag[224,233]
          childNodes: Text[219,224] value="Green"
      childNodes[5]: Text[244,245] value="\n"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<select
  ><option>Blue</option
  ><option>Green</option
  ><optgroup label="Darker"
    ><option>Dark Blue</option
    ><option>Dark Green</option></optgroup
  ></select
>
<input list="colors" />
<datalist id="colors"><option>Blue</option><option>Green</option></datalist>

```

## prints {"mode":"minify"}: code

```
<select><option>Blue<option>Green<optgroup label=Darker><option>Dark Blue<option>Dark Green</select>
<input list=colors>
<datalist id=colors><option>Blue<option>Green</datalist>

```

## prints {"mode":"copy"}: code

```
<select><option>Blue</option><option>Green</option><optgroup label="Darker"><option>Dark Blue</option><option>Dark Green</option></optgroup></select>
<input list=colors>
<datalist id=colors><option>Blue</option><option>Green</option></datalist>

```
