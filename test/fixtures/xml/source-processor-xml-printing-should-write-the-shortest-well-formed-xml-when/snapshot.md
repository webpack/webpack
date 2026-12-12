## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? doctype[21,116|31,34|-1,-1|-1,-1|36,114] attr[121,126|128,132|127,128|132,133]" attr[134,141|143,152|142,143|152,153]" attr[154,160|162,170|161,162|170,171]' attr[172,181|183,196|182,183|196,197]' attr[198,205|207,216|206,207|216,217]" open[116,218|117,120] text[218,221] open[221,228|222,227] text[228,244] close[244,252|246,251] text[252,255] open[255,259|256,257|257,258]/ text[259,262] attr[268,269|271,281|270,271|281,282]" open[262,284|263,267|282,283]/ text[284,287] open[287,292|288,290|290,291]/ text[292,295] open[295,301|296,300] text[301,305] close[305,312|307,311] text[312,315] open[315,322|316,321] comment[322,364|331,361|322,331]<![CDATA[ close[364,372|366,371] text[372,375] open[375,383|376,382] text[383,384] close[384,393|386,392] text[393,396] comment[396,418|398,416|396,398]<? text[418,419] close[419,425|421,424] end=425
```

## parses: tree

```
Document[0,425]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Doctype[21,116] name="svg"
  childNodes[2]: Element[116,425] name="svg" name[117,120] content[218,419] startTag[116,218] endTag[419,425]
    attributes[0]: Attribute[121,133] name="xmlns" value="http://www.w3.org/2000/svg" name[121,126] value[128,132]
    attributes[1]: Attribute[134,153] name="viewBox" value="0 0 10 10" name[134,141] value[143,152]
    attributes[2]: Attribute[154,171] name="data-q" value="say \"hi\"" name[154,160] value[162,170]
    attributes[3]: Attribute[172,197] name="data-both" value="it's \"q\"" name[172,181] value[183,196]
    attributes[4]: Attribute[198,217] name="data-ws" value="a b\nc" name[198,205] value[207,216]
    attributes[5]: Attribute[-1,-1] name="version" value="1.1"
    childNodes[0]: Text[218,221] value="\n  "
    childNodes[1]: Element[221,252] name="title" name[222,227] content[228,244] startTag[221,228] endTag[244,252]
      childNodes: Text[228,244] value="A & B > C"
    childNodes[2]: Text[252,255] value="\n  "
    childNodes[3]: Element[255,259] name="g" selfClosing name[256,257] content[259,259] startTag[255,259]
    childNodes[4]: Text[259,262] value="\n  "
    childNodes[5]: Element[262,284] name="path" selfClosing name[263,267] content[284,284] startTag[262,284]
      attributes: Attribute[268,282] name="d" value="M0 0L10 10" name[268,269] value[271,281]
    childNodes[6]: Text[284,287] value="\n  "
    childNodes[7]: Element[287,292] name="br" selfClosing name[288,290] content[292,292] startTag[287,292]
    childNodes[8]: Text[292,295] value="\n  "
    childNodes[9]: Element[295,312] name="text" name[296,300] content[301,305] startTag[295,301] endTag[305,312]
      childNodes: Text[301,305] value="http://www.w3.org/2000/svg"
    childNodes[10]: Text[312,315] value="\n  "
    childNodes[11]: Element[315,372] name="style" name[316,321] content[322,364] startTag[315,322] endTag[364,372]
      childNodes: Text[322,364] value="a > b { fill: red } a < b && c"
    childNodes[12]: Text[372,375] value="\n  "
    childNodes[13]: Element[375,393] name="script" name[376,382] content[383,384] startTag[375,383] endTag[384,393]
      childNodes: Text[383,384] value="x"
    childNodes[14]: Text[393,396] value="\n  "
    childNodes[15]: ProcessingInstruction[396,418] name="render" value="mode=\"fast\""
    childNodes[16]: Text[418,419] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><!DOCTYPE svg [ <!ENTITY ns "http://www.w3.org/2000/svg"> <!ATTLIST svg version CDATA "1.1"> ]><svg
  xmlns="&ns;" viewBox="0 0 10 10" data-q='say "hi"' data-both='it&apos;s "q"'
  data-ws="a b&#10;c"
>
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
<?xml version="1.0"?><!DOCTYPE svg [ <!ENTITY ns "http://www.w3.org/2000/svg"> <!ATTLIST svg version CDATA "1.1"> ]><svg xmlns="&ns;" viewBox="0 0 10 10" data-q='say "hi"' data-both='it&apos;s "q"' data-ws="a b&#10;c">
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
