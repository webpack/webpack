## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,58|48,49|58,59]" open[0,60|1,4] text[60,63] attr[69,70|72,106|71,72|106,107]" open[63,110|64,68|108,109]/ text[110,113] attr[119,120|122,157|121,122|157,158]" attr[159,165|167,171|166,167|171,172]" attr[173,185|187,188|186,187|188,189]" open[113,192|114,118|190,191]/ text[192,195] attr[201,202|204,239|203,204|239,240]" attr[241,247|249,253|248,249|253,254]" attr[255,267|269,270|268,269|270,271]" attr[272,287|289,294|288,289|294,295]" attr[296,310|312,317|311,312|317,318]" open[195,321|196,200|319,320]/ text[321,322] close[322,328|324,327] text[328,329] end=329
```

## parses: tree

```
Document[0,329]
  childNodes: Element[0,328] name="svg" name[1,4] content[60,322] startTag[0,60] endTag[322,328]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,59] name="viewBox" value="0 0 48 32" name[40,47] value[49,58]
    childNodes[0]: Text[60,63] value="\n  "
    childNodes[1]: Element[63,110] name="path" selfClosing name[64,68] content[110,110] startTag[63,110]
      attributes: Attribute[69,107] name="d" value="M 6 12 v -6 h 6 a 3 3 0 0 1 -6 6 z" name[69,70] value[72,106]
    childNodes[2]: Text[110,113] value="\n  "
    childNodes[3]: Element[113,192] name="path" selfClosing name[114,118] content[192,192] startTag[113,192]
      attributes[0]: Attribute[119,158] name="d" value="M 18 12 v -6 h 6 a 3 3 0 0 1 -6 6 z" name[119,120] value[122,157]
      attributes[1]: Attribute[159,172] name="stroke" value="#f00" name[159,165] value[167,171]
      attributes[2]: Attribute[173,189] name="stroke-width" value="4" name[173,185] value[187,188]
    childNodes[4]: Text[192,195] value="\n  "
    childNodes[5]: Element[195,321] name="path" selfClosing name[196,200] content[321,321] startTag[195,321]
      attributes[0]: Attribute[201,240] name="d" value="M 30 12 v -6 h 6 a 3 3 0 0 1 -6 6 z" name[201,202] value[204,239]
      attributes[1]: Attribute[241,254] name="stroke" value="#f00" name[241,247] value[249,253]
      attributes[2]: Attribute[255,271] name="stroke-width" value="4" name[255,267] value[269,270]
      attributes[3]: Attribute[272,295] name="stroke-linejoin" value="round" name[272,287] value[289,294]
      attributes[4]: Attribute[296,318] name="stroke-linecap" value="round" name[296,310] value[312,317]
    childNodes[6]: Text[321,322] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 32">
  <path d="M 6 12 v -6 h 6 a 3 3 0 0 1 -6 6 z"/>
  <path d="M 18 12 v -6 h 6 a 3 3 0 0 1 -6 6 z" stroke="#f00" stroke-width="4"/>
  <path
  d="M 30 12 v -6 h 6 a 3 3 0 0 1 -6 6 z" stroke="#f00" stroke-width="4"
  stroke-linejoin="round" stroke-linecap="round"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 32">
  <path d="M 6 12 v -6 h 6 a 3 3 0 0 1 -6 6 z"/>
  <path d="M 18 12 v -6 h 6 a 3 3 0 0 1 -6 6 z" stroke="#f00" stroke-width="4"/>
  <path d="M 30 12 v -6 h 6 a 3 3 0 0 1 -6 6 z" stroke="#f00" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgColors":true,"shortenSvgPathData":true,"sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="0 0 48 32" xmlns="http://www.w3.org/2000/svg"><path d="M6 12V6h6a3 3 0 01-6 6"/><path d="M18 12v-6h6a3 3 0 01-6 6z" stroke="red" stroke-width="4"/><path d="M30 12v-6h6a3 3 0 01-6 6z" stroke="red" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 32">
  <path d="M 6 12 v -6 h 6 a 3 3 0 0 1 -6 6 z" />
  <path d="M 18 12 v -6 h 6 a 3 3 0 0 1 -6 6 z" stroke="#f00" stroke-width="4" />
  <path d="M 30 12 v -6 h 6 a 3 3 0 0 1 -6 6 z" stroke="#f00" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" />
</svg>

```
