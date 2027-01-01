## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,24|17,23] text[24,48] close[48,57|50,56] text[57,58] open[58,66|59,65] text[66,69] close[69,78|71,77] text[78,79] open[79,82|80,81] text[82,134] close[134,138|136,137] text[138,139] open[139,147|140,146] text[147,150] close[150,159|152,158] text[159,160] open[160,168|161,167] text[168,175] close[175,184|177,183] text[184,185] open[185,193|186,192] text[193,196] close[196,205|198,204] text[205,206] open[206,209|207,208] text[209,251] close[251,255|253,254] text[255,256] open[256,264|257,263] text[264,267] close[267,276|269,275] text[276,277] open[277,285|278,284] text[285,295] close[295,304|297,303] text[304,305] open[305,308|306,307] text[308,326] close[326,330|328,329] text[330,331] open[331,339|332,338] text[339,342] close[342,351|344,350] text[351,352] open[352,360|353,359] text[360,376] close[376,385|378,384] text[385,386] end=386
```

## parses: tree

```
Document[0,386]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,57] name="script" name[17,23] content[24,48] startTag[16,24] endTag[48,57]
        childNodes: Text[24,48] value="var quote = /\"/;a(quote)"
      childNodes[1]: Text[57,58] value="\n"
      childNodes[2]: Element[58,78] name="script" name[59,65] content[66,69] startTag[58,66] endTag[69,78]
        childNodes: Text[66,69] value="b()"
      childNodes[3]: Text[78,79] value="\n"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[79,138] name="p" name[80,81] content[82,134] startTag[79,82] endTag[134,138]
        childNodes: Text[82,134] value="A body that does not parse keeps its neighbors apart"
      childNodes[1]: Text[138,139] value="\n"
      childNodes[2]: Element[139,159] name="script" name[140,146] content[147,150] startTag[139,147] endTag[150,159]
        childNodes: Text[147,150] value="a()"
      childNodes[3]: Text[159,160] value="\n"
      childNodes[4]: Element[160,184] name="script" name[161,167] content[168,175] startTag[160,168] endTag[175,184]
        childNodes: Text[168,175] value="var = 1"
      childNodes[5]: Text[184,185] value="\n"
      childNodes[6]: Element[185,205] name="script" name[186,192] content[193,196] startTag[185,193] endTag[196,205]
        childNodes: Text[193,196] value="b()"
      childNodes[7]: Text[205,206] value="\n"
      childNodes[8]: Element[206,255] name="p" name[207,208] content[209,251] startTag[206,209] endTag[251,255]
        childNodes: Text[209,251] value="A string that opens a body is no directive"
      childNodes[9]: Text[255,256] value="\n"
      childNodes[10]: Element[256,276] name="script" name[257,263] content[264,267] startTag[256,264] endTag[267,276]
        childNodes: Text[264,267] value="a()"
      childNodes[11]: Text[276,277] value="\n"
      childNodes[12]: Element[277,304] name="script" name[278,284] content[285,295] startTag[277,285] endTag[295,304]
        childNodes: Text[285,295] value="\"x\".trim()"
      childNodes[13]: Text[304,305] value="\n"
      childNodes[14]: Element[305,330] name="p" name[306,307] content[308,326] startTag[305,308] endTag[326,330]
        childNodes: Text[308,326] value="A directive is one"
      childNodes[15]: Text[330,331] value="\n"
      childNodes[16]: Element[331,351] name="script" name[332,338] content[339,342] startTag[331,339] endTag[342,351]
        childNodes: Text[339,342] value="a()"
      childNodes[17]: Text[351,352] value="\n"
      childNodes[18]: Element[352,385] name="script" name[353,359] content[360,376] startTag[352,360] endTag[376,385]
        childNodes: Text[360,376] value="\"use strict\";b()"
      childNodes[19]: Text[385,386] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<script>var quote = /"/;a(quote)</script>
<script>b()</script>
<p>A body that does not parse keeps its neighbors apart</p>
<script>a()</script>
<script>var = 1</script>
<script>b()</script>
<p>A string that opens a body is no directive</p>
<script>a()</script>
<script>"x".trim()</script>
<p>A directive is one</p>
<script>a()</script>
<script>"use strict";b()</script>

```

## prints {"mode":"minify"}: code

```
<!doctype html><script>var quote = /"/;a(quote)</script><script>b()</script><p>A body that does not parse keeps its neighbors apart</p>
<script>a()</script>
<script>var = 1</script>
<script>b()</script>
<p>A string that opens a body is no directive</p>
<script>a()</script>
<script>"x".trim()</script>
<p>A directive is one</p>
<script>a()</script>
<script>"use strict";b()</script>

```

## prints {"mode":"minify","mergeScripts":true}: code

```
<!doctype html><script>var quote = /"/;a(quote)
;b()</script><p>A body that does not parse keeps its neighbors apart</p>
<script>a()</script>
<script>var = 1</script>
<script>b()</script>
<p>A string that opens a body is no directive</p>
<script>a()
;"x".trim()</script>

<p>A directive is one</p>
<script>a()</script>
<script>"use strict";b()</script>

```
