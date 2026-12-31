## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,23|17,22] text[23,57] close[57,65|59,64] text[65,66] open[66,69|67,68] text[69,74] close[74,78|76,77] text[78,79] open[79,87|80,86] text[87,109] close[109,118|111,117] text[118,119] open[119,127|120,126] text[127,156] close[156,165|158,164] text[165,166] open[166,169|167,168] text[169,186] close[186,190|188,189] text[190,191] open[191,199|192,198] text[199,221] close[221,230|223,229] text[230,231] open[231,239|232,238] text[239,299] close[299,308|301,307] text[308,309] open[309,312|310,311] text[312,336] close[336,340|338,339] text[340,341] open[341,349|342,348] text[349,371] close[371,380|373,379] text[380,381] open[381,389|382,388] text[389,428] close[428,437|430,436] text[437,438] open[438,441|439,440] text[441,452] close[452,456|454,455] text[456,457] open[457,465|458,464] text[465,487] close[487,496|489,495] text[496,497] open[497,505|498,504] text[505,530] close[530,539|532,538] text[539,540] end=540
```

## parses: tree

```
Document[0,540]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,65] name="title" name[17,22] content[23,57] startTag[16,23] endTag[57,65]
        childNodes: Text[23,57] value="Scripts with a function in a block"
      childNodes[1]: Text[65,66] value="\n"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[66,78] name="p" name[67,68] content[69,74] startTag[66,69] endTag[74,78]
        childNodes: Text[69,74] value="An if"
      childNodes[1]: Text[78,79] value="\n"
      childNodes[2]: Element[79,118] name="script" name[80,86] content[87,109] startTag[79,87] endTag[109,118]
        childNodes: Text[87,109] value="seen.push(\"f\" in this)"
      childNodes[3]: Text[118,119] value="\n"
      childNodes[4]: Element[119,165] name="script" name[120,126] content[127,156] startTag[119,127] endTag[156,165]
        childNodes: Text[127,156] value="if (seen) { function f() {} }"
      childNodes[5]: Text[165,166] value="\n"
      childNodes[6]: Element[166,190] name="p" name[167,168] content[169,186] startTag[166,169] endTag[186,190]
        childNodes: Text[169,186] value="A case, in a loop"
      childNodes[7]: Text[190,191] value="\n"
      childNodes[8]: Element[191,230] name="script" name[192,198] content[199,221] startTag[191,199] endTag[221,230]
        childNodes: Text[199,221] value="seen.push(\"g\" in this)"
      childNodes[9]: Text[230,231] value="\n"
      childNodes[10]: Element[231,308] name="script" name[232,238] content[239,299] startTag[231,239] endTag[299,308]
        childNodes: Text[239,299] value="for (const x of seen) switch (x) { case 1: function g() {} }"
      childNodes[11]: Text[308,309] value="\n"
      childNodes[12]: Element[309,340] name="p" name[310,311] content[312,336] startTag[309,312] endTag[336,340]
        childNodes: Text[312,336] value="In a function, no global"
      childNodes[13]: Text[340,341] value="\n"
      childNodes[14]: Element[341,380] name="script" name[342,348] content[349,371] startTag[341,349] endTag[371,380]
        childNodes: Text[349,371] value="seen.push(\"h\" in this)"
      childNodes[15]: Text[380,381] value="\n"
      childNodes[16]: Element[381,437] name="script" name[382,388] content[389,428] startTag[381,389] endTag[428,437]
        childNodes: Text[389,428] value="(function () { { function h() {} } })()"
      childNodes[17]: Text[437,438] value="\n"
      childNodes[18]: Element[438,456] name="p" name[439,440] content[441,452] startTag[438,441] endTag[452,456]
        childNodes: Text[441,452] value="No function"
      childNodes[19]: Text[456,457] value="\n"
      childNodes[20]: Element[457,496] name="script" name[458,464] content[465,487] startTag[457,465] endTag[487,496]
        childNodes: Text[465,487] value="seen.push(\"k\" in this)"
      childNodes[21]: Text[496,497] value="\n"
      childNodes[22]: Element[497,539] name="script" name[498,504] content[505,530] startTag[497,505] endTag[530,539]
        childNodes: Text[505,530] value="{ let k = 1; class C {} }"
      childNodes[23]: Text[539,540] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<title>Scripts with a function in a block</title>
<p>An if</p>
<script>seen.push("f" in this)</script>
<script>if (seen) { function f() {} }</script>
<p>A case, in a loop</p>
<script>seen.push("g" in this)</script>
<script>for (const x of seen) switch (x) { case 1: function g() {} }</script>
<p>In a function, no global</p>
<script>seen.push("h" in this)</script>
<script>(function () { { function h() {} } })()</script>
<p>No function</p>
<script>seen.push("k" in this)</script>
<script>{ let k = 1; class C {} }</script>

```

## prints {"mode":"minify"}: code

```
<!doctype html><title>Scripts with a function in a block</title><p>An if</p>
<script>seen.push("f" in this)</script>
<script>if (seen) { function f() {} }</script>
<p>A case, in a loop</p>
<script>seen.push("g" in this)</script>
<script>for (const x of seen) switch (x) { case 1: function g() {} }</script>
<p>In a function, no global</p>
<script>seen.push("h" in this)</script>
<script>(function () { { function h() {} } })()</script>
<p>No function</p>
<script>seen.push("k" in this)</script>
<script>{ let k = 1; class C {} }</script>

```

## prints {"mode":"minify","mergeScripts":true}: code

```
<!doctype html><title>Scripts with a function in a block</title><p>An if</p>
<script>seen.push("f" in this)</script>
<script>if (seen) { function f() {} }</script>
<p>A case, in a loop</p>
<script>seen.push("g" in this)</script>
<script>for (const x of seen) switch (x) { case 1: function g() {} }</script>
<p>In a function, no global</p>
<script>seen.push("h" in this)
;(function () { { function h() {} } })()</script>

<p>No function</p>
<script>seen.push("k" in this)
;{ let k = 1; class C {} }</script>


```
