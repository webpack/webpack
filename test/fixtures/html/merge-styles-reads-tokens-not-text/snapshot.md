## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,23|17,22] text[23,35] close[35,43|37,42] text[43,44] open[44,51|45,50] text[51,71] close[71,79|73,78] text[79,80] open[80,87|81,86] text[87,115] close[115,123|117,122] text[123,124] open[124,127|125,126] text[127,136] close[136,140|138,139] text[140,141] open[141,148|142,147] text[148,160] close[160,168|162,167] text[168,169] open[169,176|170,175] text[176,214] close[214,222|216,221] text[222,223] open[223,230|224,229] text[230,249] close[249,257|251,256] text[257,258] open[258,261|259,260] text[261,275] close[275,279|277,278] text[279,280] open[280,287|281,286] text[287,299] close[299,307|301,306] text[307,308] open[308,315|309,314] text[315,336] close[336,344|338,343] text[344,345] end=345
```

## parses: tree

```
Document[0,345]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,43] name="style" name[17,22] content[23,35] startTag[16,23] endTag[35,43]
        childNodes: Text[23,35] value="a{color:red}"
      childNodes[1]: Text[43,44] value="\n"
      childNodes[2]: Element[44,79] name="style" name[45,50] content[51,71] startTag[44,51] endTag[71,79]
        childNodes: Text[51,71] value="b{content:\"@import\"}"
      childNodes[3]: Text[79,80] value="\n"
      childNodes[4]: Element[80,123] name="style" name[81,86] content[87,115] startTag[80,87] endTag[115,123]
        childNodes: Text[87,115] value="/* @namespace */c{color:red}"
      childNodes[5]: Text[123,124] value="\n"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[124,140] name="p" name[125,126] content[127,136] startTag[124,127] endTag[136,140]
        childNodes: Text[127,136] value="Real ones"
      childNodes[1]: Text[140,141] value="\n"
      childNodes[2]: Element[141,168] name="style" name[142,147] content[148,160] startTag[141,148] endTag[160,168]
        childNodes: Text[148,160] value="a{color:red}"
      childNodes[3]: Text[168,169] value="\n"
      childNodes[4]: Element[169,222] name="style" name[170,175] content[176,214] startTag[169,176] endTag[214,222]
        childNodes: Text[176,214] value="@container (width > 1px){b{color:red}}"
      childNodes[5]: Text[222,223] value="\n"
      childNodes[6]: Element[223,257] name="style" name[224,229] content[230,249] startTag[223,230] endTag[249,257]
        childNodes: Text[230,249] value="@IMPORT url(x.css);"
      childNodes[7]: Text[257,258] value="\n"
      childNodes[8]: Element[258,279] name="p" name[259,260] content[261,275] startTag[258,261] endTag[275,279]
        childNodes: Text[261,275] value="An escaped one"
      childNodes[9]: Text[279,280] value="\n"
      childNodes[10]: Element[280,307] name="style" name[281,286] content[287,299] startTag[280,287] endTag[299,307]
        childNodes: Text[287,299] value="a{color:red}"
      childNodes[11]: Text[307,308] value="\n"
      childNodes[12]: Element[308,344] name="style" name[309,314] content[315,336] startTag[308,315] endTag[336,344]
        childNodes: Text[315,336] value="@\\69mport url(x.css);"
      childNodes[13]: Text[344,345] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<style>a{color:red}</style>
<style>b{content:"@import"}</style>
<style>/* @namespace */c{color:red}</style>
<p>Real ones</p>
<style>a{color:red}</style>
<style>@container (width > 1px){b{color:red}}</style>
<style>@IMPORT url(x.css);</style>
<p>An escaped one</p>
<style>a{color:red}</style>
<style>@\69mport url(x.css);</style>

```

## prints {"mode":"minify"}: code

```
<!doctype html><style>a{color:red}</style><style>b{content:"@import"}</style><style>/* @namespace */c{color:red}</style><p>Real ones</p>
<style>a{color:red}</style>
<style>@container (width > 1px){b{color:red}}</style>
<style>@IMPORT url(x.css);</style>
<p>An escaped one</p>
<style>a{color:red}</style>
<style>@\69mport url(x.css);</style>

```

## prints {"mode":"minify","mergeStyles":true}: code

```
<!doctype html><style>a{color:red}b{content:"@import"}/* @namespace */c{color:red}</style><p>Real ones</p>
<style>a{color:red}@container (width > 1px){b{color:red}}</style>

<style>@IMPORT url(x.css);</style>
<p>An escaped one</p>
<style>a{color:red}</style>
<style>@\69mport url(x.css);</style>

```
