## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] doctype[22,117|32,35|-1,-1|-1,-1|37,115] text[117,118] comment[118,140|122,137|118,122]<!-- text[140,141] attr[146,151|153,157|152,153|157,158]" attr[159,166|170,179|169,170|179,180]" attr[182,188|190,198|189,190|198,199]' attr[200,209|211,229|210,211|229,230]" attr[231,238|240,249|239,240|249,250]" open[141,251|142,145] text[251,254] open[254,261|255,260] text[261,277] close[277,285|279,284] text[285,288] open[288,291|289,290] comment[291,305|295,302|291,295]<!-- close[305,309|307,308] text[309,312] attr[318,319|321,331|320,321|331,332]" open[312,334|313,317] close[334,341|336,340] text[341,344] open[344,348|345,347] close[348,353|350,352] text[353,356] open[356,362|357,361] text[362,366] close[366,373|368,372] text[373,376] open[376,383|377,382] comment[383,425|392,422|383,392]<![CDATA[ close[425,433|427,432] text[433,436] open[436,444|437,443] comment[444,457|453,454|444,453]<![CDATA[ close[457,466|459,465] text[466,469] comment[469,491|471,489|469,471]<? text[491,492] close[492,498|494,497] text[498,499] end=499
```

## parses: tree

```
Document[0,499]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Doctype[22,117] name="svg"
  childNodes[2]: Comment[118,140] value=" drawn by hand "
  childNodes[3]: Element[141,498] name="svg" name[142,145] content[251,492] startTag[141,251] endTag[492,498]
    attributes[0]: Attribute[146,158] name="xmlns" value="http://www.w3.org/2000/svg" name[146,151] value[153,157]
    attributes[1]: Attribute[159,180] name="viewBox" value="0 0 10 10" name[159,166] value[170,179]
    attributes[2]: Attribute[182,199] name="data-q" value="say \"hi\"" name[182,188] value[190,198]
    attributes[3]: Attribute[200,230] name="data-both" value="it's \"q\"" name[200,209] value[211,229]
    attributes[4]: Attribute[231,250] name="data-ws" value="a b\nc" name[231,238] value[240,249]
    attributes[5]: Attribute[-1,-1] name="version" value="1.1"
    childNodes[0]: Text[251,254] value="\n  "
    childNodes[1]: Element[254,285] name="title" name[255,260] content[261,277] startTag[254,261] endTag[277,285]
      childNodes: Text[261,277] value="A & B > C"
    childNodes[2]: Text[285,288] value="\n  "
    childNodes[3]: Element[288,309] name="g" name[289,290] content[291,305] startTag[288,291] endTag[305,309]
      childNodes: Comment[291,305] value=" inert "
    childNodes[4]: Text[309,312] value="\n  "
    childNodes[5]: Element[312,341] name="path" name[313,317] content[334,334] startTag[312,334] endTag[334,341]
      attributes: Attribute[318,332] name="d" value="M0 0L10 10" name[318,319] value[321,331]
    childNodes[6]: Text[341,344] value="\n  "
    childNodes[7]: Element[344,353] name="br" name[345,347] content[348,348] startTag[344,348] endTag[348,353]
    childNodes[8]: Text[353,356] value="\n  "
    childNodes[9]: Element[356,373] name="text" name[357,361] content[362,366] startTag[356,362] endTag[366,373]
      childNodes: Text[362,366] value="http://www.w3.org/2000/svg"
    childNodes[10]: Text[373,376] value="\n  "
    childNodes[11]: Element[376,433] name="style" name[377,382] content[383,425] startTag[376,383] endTag[425,433]
      childNodes: Text[383,425] value="a > b { fill: red } a < b && c"
    childNodes[12]: Text[433,436] value="\n  "
    childNodes[13]: Element[436,466] name="script" name[437,443] content[444,457] startTag[436,444] endTag[457,466]
      childNodes: Text[444,457] value="x"
    childNodes[14]: Text[466,469] value="\n  "
    childNodes[15]: ProcessingInstruction[469,491] name="render" value="mode=\"fast\""
    childNodes[16]: Text[491,492] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><!DOCTYPE svg [ <!ENTITY ns "http://www.w3.org/2000/svg"> <!ATTLIST svg version CDATA "1.1"> ]><!-- drawn by hand --><svg
  xmlns="&ns;" viewBox = "0 0 10 10" data-q='say "hi"'
  data-both="it's &quot;q&quot;" data-ws="a
b&#10;c"
>
  <title>A &amp; B &gt; C</title>
  <g><!-- inert --></g>
  <path d="M0 0L10 10"></path>
  <br></br>
  <text>&ns;</text>
  <style><![CDATA[a > b { fill: red } a < b && c]]></style>
  <script><![CDATA[x]]></script>
  <?render mode="fast"?>
</svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg [ <!ENTITY ns "http://www.w3.org/2000/svg"> <!ATTLIST svg version CDATA "1.1"> ]><svg xmlns="&ns;" viewBox="0 0 10 10" data-q='say "hi"' data-both='it&apos;s "q"' data-ws="a b&#10;c">
  <title>A &amp; B &gt; C</title>
  <g/>
  <path d="M0 0L10 10"/>
  <br/>
  <text>&ns;</text>
  <style><![CDATA[a > b { fill: red } a < b && c]]></style>
  <script>x</script>
  <?render mode="fast"?>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<!DOCTYPE svg [ <!ENTITY ns "http://www.w3.org/2000/svg"> <!ATTLIST svg version CDATA "1.1"> ]>
<!-- drawn by hand -->
<svg xmlns="&ns;" viewBox = "0 0 10 10"  data-q='say "hi"' data-both="it's &quot;q&quot;" data-ws="a
b&#10;c">
  <title>A &amp; B &gt; C</title>
  <g><!-- inert --></g>
  <path d="M0 0L10 10" ></path>
  <br></br>
  <text>&ns;</text>
  <style><![CDATA[a > b { fill: red } a < b && c]]></style>
  <script><![CDATA[x]]></script>
  <?render mode="fast"?>
</svg>

```
