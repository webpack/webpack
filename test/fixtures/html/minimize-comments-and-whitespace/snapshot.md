## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,30] open[30,37|31,36] text[37,60] close[60,68|62,67] text[68,69] close[69,76|71,75] text[76,77] open[77,83|78,82] text[83,84] open[84,89|85,88] text[89,98] close[98,104|100,103] text[104,107] open[107,112|108,111] text[112,115] close[115,121|117,120] text[121,122] open[122,128|123,127] text[128,131] close[131,138|133,137] open[138,144|139,143] text[144,147] close[147,154|149,153] text[154,155] comment[155,193|159,190|155,159]<!-- text[193,194] comment[194,228|198,225|194,198]<!-- text[228,229] comment[229,276|233,273|229,233]<!-- text[276,277] open[277,282|278,281] text[282,301] close[301,307|303,306] text[307,308] close[308,315|310,314] text[315,316] close[316,323|318,322] text[323,324] end=324
```

## parses: tree

```
Document[0,324]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,324] name="html" name[17,21] content[22,324] startTag[16,22]
    childNodes[0]: Element[23,69] name="head" name[24,28] content[29,69] startTag[23,29]
      childNodes[0]: Text[29,30] value="\n"
      childNodes[1]: Element[30,68] name="title" name[31,36] content[37,60] startTag[30,37] endTag[60,68]
        childNodes: Text[37,60] value="Comments and whitespace"
      childNodes[2]: Text[68,69] value="\n"
    childNodes[1]: Text[76,77] value="\n"
    childNodes[2]: Element[77,324] name="body" name[78,82] content[83,324] startTag[77,83]
      childNodes[0]: Text[83,84] value="\n"
      childNodes[1]: Element[84,104] name="div" name[85,88] content[89,98] startTag[84,89] endTag[98,104]
        childNodes: Text[89,98] value="  a   b  "
      childNodes[2]: Text[104,107] value="\n  "
      childNodes[3]: Element[107,121] name="div" name[108,111] content[112,115] startTag[107,112] endTag[115,121]
        childNodes: Text[112,115] value=" c "
      childNodes[4]: Text[121,122] value="\n"
      childNodes[5]: Element[122,138] name="span" name[123,127] content[128,131] startTag[122,128] endTag[131,138]
        childNodes: Text[128,131] value=" d "
      childNodes[6]: Element[138,154] name="span" name[139,143] content[144,147] startTag[138,144] endTag[147,154]
        childNodes: Text[144,147] value=" e "
      childNodes[7]: Text[154,155] value="\n"
      childNodes[8]: Comment[155,193] value=" @license MIT: kept by pattern "
      childNodes[9]: Text[193,194] value="\n"
      childNodes[10]: Comment[194,228] value=" ordinary chatter: dropped "
      childNodes[11]: Text[228,229] value="\n"
      childNodes[12]: Comment[229,276] value="[if IE 8]><p  class=\"a\" >ie</p><![endif]"
      childNodes[13]: Text[276,277] value="\n"
      childNodes[14]: Element[277,307] name="pre" name[278,281] content[282,301] startTag[277,282] endTag[301,307]
        childNodes: Text[282,301] value="  verbatim   here  "
      childNodes[15]: Text[307,324] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><html><head>
<title>Comments and whitespace</title>
</head>
<body>
<div>  a   b  </div>
  <div> c </div>
<span> d </span><span> e </span>
<!-- @license MIT: kept by pattern -->
<!-- ordinary chatter: dropped -->
<!--[if IE 8]><p  class="a" >ie</p><![endif]-->
<pre>  verbatim   here  </pre>


</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>Comments and whitespace</title></head><body>
<div>  a   b  </div>
  <div> c </div>
<span> d </span><span> e </span>


<!--[if IE 8]><p  class="a" >ie</p><![endif]-->
<pre>  verbatim   here  </pre>


</body></html>
```

## prints {"mode":"minify","collapseWhitespace":"smart"}: code

```
<!doctype html><head><title>Comments and whitespace</title></head><body><div>a b</div><div>c</div> <span> d </span><span> e </span>   <!--[if IE 8]><p  class="a" >ie</p><![endif]--><pre>  verbatim   here  </pre></body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<head>
<title>Comments and whitespace</title>
</head>
<body>
<div>  a   b  </div>
  <div> c </div>
<span> d </span><span> e </span>
<!-- @license MIT: kept by pattern -->
<!-- ordinary chatter: dropped -->
<!--[if IE 8]><p  class="a" >ie</p><![endif]-->
<pre>  verbatim   here  </pre>
</body>
</html>

```
