## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,23] close[23,31|25,30] text[31,32] comment[32,127|36,124|32,36]<!-- text[127,128] comment[128,170|132,167|128,132]<!-- open[170,173|171,172] text[173,174] close[174,178|176,177] comment[178,208|182,205|178,182]<!-- text[208,209] open[209,216|210,215] comment[216,271|220,268|216,220]<!-- close[271,279|273,278] text[279,280] comment[280,298|284,295|280,284]<!-- attr[302,307|309,310|308,309|310,311]" open[298,313|299,300] text[313,318] close[318,322|320,321] comment[322,338|326,335|322,326]<!-- text[338,339] comment[339,363|343,360|339,343]<!-- comment[363,386|367,383|363,367]<!-- text[386,387] attr[395,401|403,447|402,403|447,448]" open[387,449|388,394] close[449,458|451,457] text[458,459] error[503,503]:eof-in-comment comment[459,503|463,503|459,463]<!-- end=503
```

## parses: tree

```
Document[0,503]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[15,31] name="title" name[16,21] content[22,23] startTag[15,22] endTag[23,31]
        childNodes: Text[22,23] value="t"
      childNodes[1]: Text[31,32] value="\n"
      childNodes[2]: Comment[32,127] value="[if lt IE 9]><script  src=\"h.js\" ></script><style>a { color : #ff0000 }</style><![endif]"
      childNodes[3]: Text[127,128] value="\n"
      childNodes[4]: Comment[128,170] value="[if IE]><div  class=\"ie\" ><![endif]"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[170,178] name="p" name[171,172] content[173,174] startTag[170,173] endTag[174,178]
        childNodes: Text[173,174] value="x"
      childNodes[1]: Comment[178,208] value="[if IE]></div><![endif]"
      childNodes[2]: Text[208,209] value="\n"
      childNodes[3]: Element[209,279] name="table" name[210,215] content[216,271] startTag[209,216] endTag[271,279]
        childNodes: Comment[216,271] value="[if IE]><tr><td  class=\"c\" >a</td></tr><![endif]"
      childNodes[4]: Text[279,280] value="\n"
      childNodes[5]: Comment[280,298] value="[if !IE]><!"
      childNodes[6]: Element[298,322] name="b" name[299,300] content[313,318] startTag[298,313] endTag[318,322]
        attributes: Attribute[302,311] name="class" value="x" name[302,307] value[309,310]
        childNodes: Text[313,318] value="shown"
      childNodes[7]: Comment[322,338] value="<![endif]"
      childNodes[8]: Text[338,339] value="\n"
      childNodes[9]: Comment[339,363] value="[if IE]><![endif]"
      childNodes[10]: Comment[363,386] value="[if IE]> no end "
      childNodes[11]: Text[386,387] value="\n"
      childNodes[12]: Element[387,458] name="iframe" name[388,394] content[449,449] startTag[387,449] endTag[449,458]
        attributes: Attribute[395,448] name="srcdoc" value="<!--[if IE]><b  class='x' >1</b><![endif]-->" name[395,401] value[403,447]
      childNodes[13]: Text[458,459] value="\n"
      childNodes[14]: Comment[459,503] value="[if IE]><b  class=\"x\" >end</b><![endif]\n"
```

## parses: errors

```
error[503,503]:eof-in-comment
```

## prints {"mode":"beautify"}: code

```
<!doctype html><title>t</title>
<!--[if lt IE 9]><script src="h.js"></script><style>a { color : #ff0000 }</style><![endif]-->
<!--[if IE]><div  class="ie" ><![endif]--><p>x</p><!--[if IE]></div><![endif]-->
<table><!--[if IE]><tr><td  class="c" >a</td></tr><![endif]--></table>
<!--[if !IE]><!--><b class="x">shown</b><!--<![endif]-->
<!--[if IE]><![endif]--><!--[if IE]> no end -->
<iframe srcdoc="<!--[if IE]><b  class='x' >1</b><![endif]-->"></iframe>
<!--[if IE]><b  class="x" >end</b><![endif]
-->
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><!--[if lt IE 9]><script  src="h.js" ></script><style>a { color : #ff0000 }</style><![endif]--><!--[if IE]><div  class="ie" ><![endif]--><p>x</p><!--[if IE]></div><![endif]-->
<table><!--[if IE]><tr><td  class="c" >a</td></tr><![endif]--></table>
<!--[if !IE]><!--><b class=x>shown</b><!--<![endif]-->
<!--[if IE]><![endif]--><!--[if IE]> no end -->
<iframe srcdoc="<!--[if IE]><b  class='x' >1</b><![endif]-->"></iframe>
<!--[if IE]><b  class="x" >end</b><![endif]
-->
```

## prints {"print":"htmlMinify","minifyConditionalComments":true,"css":{}}: code

```
<!doctype html><title>t</title><!--[if lt IE 9]><script src=h.js></script><style>a{color:red}</style><![endif]--><!--[if IE]><div  class="ie" ><![endif]--><p>x</p><!--[if IE]></div><![endif]-->
<table><!--[if IE]><tr><td  class="c" >a</td></tr><![endif]--></table>
<!--[if !IE]><!--><b class=x>shown</b><!--<![endif]-->
<!--[if IE]><![endif]--><!--[if IE]> no end -->
<iframe srcdoc="<!--[if IE]><b class=x>1</b><![endif]-->"></iframe>
<!--[if IE]><b class=x>end</b><![endif]
-->
```

## prints {"print":"htmlMinify","css":{}}: code

```
<!doctype html><title>t</title><!--[if lt IE 9]><script  src="h.js" ></script><style>a { color : #ff0000 }</style><![endif]--><!--[if IE]><div  class="ie" ><![endif]--><p>x</p><!--[if IE]></div><![endif]-->
<table><!--[if IE]><tr><td  class="c" >a</td></tr><![endif]--></table>
<!--[if !IE]><!--><b class=x>shown</b><!--<![endif]-->
<!--[if IE]><![endif]--><!--[if IE]> no end -->
<iframe srcdoc="<!--[if IE]><b  class='x' >1</b><![endif]-->"></iframe>
<!--[if IE]><b  class="x" >end</b><![endif]
-->
```

## prints {"mode":"minify","minifyConditionalComments":true,"renderEmbeddedSource":{"name":"answers","options":{"html/conditional-comment":"<b class=x>--><b>"}}}: code

```
<!doctype html><title>t</title><!--[if lt IE 9]><script  src="h.js" ></script><style>a { color : #ff0000 }</style><![endif]--><!--[if IE]><div  class="ie" ><![endif]--><p>x</p><!--[if IE]></div><![endif]-->
<table><!--[if IE]><tr><td  class="c" >a</td></tr><![endif]--></table>
<!--[if !IE]><!--><b class=x>shown</b><!--<![endif]-->
<!--[if IE]><![endif]--><!--[if IE]> no end -->
<iframe srcdoc="<!--[if IE]><b  class='x' >1</b><![endif]-->"></iframe>
<!--[if IE]><b  class="x" >end</b><![endif]
-->
```

## prints {"mode":"copy"}: code

```
<!doctype html><title>t</title>
<!--[if lt IE 9]><script  src="h.js" ></script><style>a { color : #ff0000 }</style><![endif]-->
<!--[if IE]><div  class="ie" ><![endif]--><p>x</p><!--[if IE]></div><![endif]-->
<table><!--[if IE]><tr><td  class="c" >a</td></tr><![endif]--></table>
<!--[if !IE]><!--><b  class="x" >shown</b><!--<![endif]-->
<!--[if IE]><![endif]--><!--[if IE]> no end -->
<iframe srcdoc="<!--[if IE]><b  class='x' >1</b><![endif]-->"></iframe>
<!--[if IE]><b  class="x" >end</b><![endif]

```
