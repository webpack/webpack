## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,40] open[40,47|41,46] text[47,72] close[72,80|74,79] text[80,81] open[81,88|82,87] text[88,689] close[689,697|691,696] text[697,698] attr[706,710|712,728|711,712|728,729]" open[698,730|699,705] text[730,764] close[764,773|766,772] text[773,774] open[774,782|775,781] text[782,831] close[831,840|833,839] text[840,841] close[841,848|843,847] text[848,849] open[849,855|850,854] text[855,856] attr[859,864|866,917|865,866|917,918]" attr[919,926|928,960|927,928|960,961]" open[856,962|857,858] text[962,968] close[968,972|970,971] text[972,973] attr[978,985|987,994|986,987|994,995]" open[973,996|974,977] text[996,999] attr[1006,1010|1012,1015|1011,1012|1015,1016]" open[999,1020|1000,1004|1018,1019]/ text[1020,1023] close[1023,1029|1025,1028] text[1029,1030] attr[1038,1044|1046,1139|1045,1046|1139,1140]" open[1030,1141|1031,1037] close[1141,1150|1143,1149] text[1150,1151] attr[1159,1165|1166,1189] open[1151,1190|1152,1158] close[1190,1199|1192,1198] text[1199,1200] close[1200,1207|1202,1206] text[1207,1208] close[1208,1215|1210,1214] end=1215
```

## parses: tree

```
Document[0,1215]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,1215] name="html" name[17,21] content[32,1208] startTag[16,32] endTag[1208,1215]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,841] name="head" name[34,38] content[39,841] startTag[33,39]
      childNodes[0]: Text[39,40] value="\n"
      childNodes[1]: Element[40,80] name="title" name[41,46] content[47,72] startTag[40,47] endTag[72,80]
        childNodes: Text[47,72] value="   every embedded body   "
      childNodes[2]: Text[80,81] value="\n"
      childNodes[3]: Element[81,697] name="style" name[82,87] content[88,689] startTag[81,88] endTag[689,697]
        childNodes: Text[88,689] value="\n  /* a comment */\n  .a { color : #ff0000 ; margin : 10px 10px 10px 10px }\n  .svg { background : url(\"data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>\") }\n  .css { background : url(\"data:text/css,.i {  color : #ff0000  }\") }\n  .html { background : url(\"data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>\") }\n  .json { background : url('data:application/json,{ \"a\" :  1 }') }\n  .js { background : url(\"data:text/javascript,var  a  =  1 ;\") }\n  .b64 { background : url(\"data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ==\") }\n  .png { background : url(\"data:image/png;base64,AAAA\") }\n"
      childNodes[4]: Text[697,698] value="\n"
      childNodes[5]: Element[698,773] name="script" name[699,705] content[730,764] startTag[698,730] endTag[764,773]
        attributes: Attribute[706,729] name="type" value="application/json" name[706,710] value[712,728]
        childNodes: Text[730,764] value="  { \"a\" :  1 , \"b\" : [ 1 , 2 ] }  "
      childNodes[6]: Text[773,774] value="\n"
      childNodes[7]: Element[774,840] name="script" name[775,781] content[782,831] startTag[774,782] endTag[831,840]
        childNodes: Text[782,831] value="  var  a  =  1 ;  function  f ( ) { return  a }  "
      childNodes[8]: Text[840,841] value="\n"
    childNodes[1]: Text[848,849] value="\n"
    childNodes[2]: Element[849,1215] name="body" name[850,854] content[855,1215] startTag[849,855]
      childNodes[0]: Text[855,856] value="\n"
      childNodes[1]: Element[856,972] name="p" name[857,858] content[962,968] startTag[856,962] endTag[968,972]
        attributes[0]: Attribute[859,918] name="style" value="  COLOR : #ff0000 ;  margin : 10px 10px 10px 10px  " name[859,864] value[866,917]
        attributes[1]: Attribute[919,961] name="onclick" value="  f( 1 )  ;  g( 2 )  ;  h( 3 )  " name[919,926] value[928,960]
        childNodes: Text[962,968] value="styled"
      childNodes[2]: Text[972,973] value="\n"
      childNodes[3]: Element[973,1029] name="svg" svg name[974,977] content[996,1023] startTag[973,996] endTag[1023,1029]
        attributes: Attribute[978,995] name="viewBox" value="0 0 2 2" name[978,985] value[987,994]
        childNodes[0]: Text[996,999] value="   "
        childNodes[1]: Element[999,1020] name="rect" svg selfClosing name[1000,1004] content[1020,1020] startTag[999,1020]
          attributes: Attribute[1006,1016] name="fill" value="red" name[1006,1010] value[1012,1015]
        childNodes[2]: Text[1020,1023] value="   "
      childNodes[4]: Text[1029,1030] value="\n"
      childNodes[5]: Element[1030,1150] name="iframe" name[1031,1037] content[1141,1141] startTag[1030,1141] endTag[1141,1150]
        attributes: Attribute[1038,1140] name="srcdoc" value="<!-- c --><style>.s{ color : #ff0000 }</style><p>   deep   </p>" name[1038,1044] value[1046,1139]
      childNodes[6]: Text[1150,1151] value="\n"
      childNodes[7]: Element[1151,1199] name="iframe" name[1152,1158] content[1190,1190] startTag[1151,1190] endTag[1190,1199]
        attributes: Attribute[1159,1189] name="srcdoc" value="<p>bare</p>" name[1159,1165] value[1166,1189]
      childNodes[8]: Text[1199,1208] value="\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head>
<title>   every embedded body   </title>
<style>
  /* a comment */
  .a { color : #ff0000 ; margin : 10px 10px 10px 10px }
  .svg { background : url("data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>") }
  .css { background : url("data:text/css,.i {  color : #ff0000  }") }
  .html { background : url("data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>") }
  .json { background : url('data:application/json,{ "a" :  1 }') }
  .js { background : url("data:text/javascript,var  a  =  1 ;") }
  .b64 { background : url("data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ==") }
  .png { background : url("data:image/png;base64,AAAA") }
</style>
<script type="application/json">  { "a" :  1 , "b" : [ 1 , 2 ] }  </script>
<script>  var  a  =  1 ;  function  f ( ) { return  a }  </script>
</head>
<body>
<p
      style="  COLOR : #ff0000 ;  margin : 10px 10px 10px 10px  "
      onclick="  f( 1 )  ;  g( 2 )  ;  h( 3 )  "
      >styled</p
    >
<svg viewBox="0 0 2 2">   <rect fill="red" />   </svg>
<iframe
      srcdoc="&lt;!-- c --&gt;&lt;style&gt;.s{ color : #ff0000 }&lt;/style&gt;&lt;p&gt;   deep   &lt;/p&gt;"
    ></iframe>
<iframe srcdoc="&lt;p&gt;bare&lt;/p&gt;"></iframe>
</body>
</html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><title>   every embedded body   </title><style>
  /* a comment */
  .a { color : #ff0000 ; margin : 10px 10px 10px 10px }
  .svg { background : url("data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>") }
  .css { background : url("data:text/css,.i {  color : #ff0000  }") }
  .html { background : url("data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>") }
  .json { background : url('data:application/json,{ "a" :  1 }') }
  .js { background : url("data:text/javascript,var  a  =  1 ;") }
  .b64 { background : url("data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ==") }
  .png { background : url("data:image/png;base64,AAAA") }
</style><script type=application/json>  { "a" :  1 , "b" : [ 1 , 2 ] }  </script><script>  var  a  =  1 ;  function  f ( ) { return  a }  </script></head><body>
<p style="  COLOR : #ff0000 ;  margin : 10px 10px 10px 10px  " onclick="  f( 1 )  ;  g( 2 )  ;  h( 3 )  ">styled</p>
<svg viewBox="0 0 2 2">   <rect fill=red />   </svg>
<iframe srcdoc="<!-- c --><style>.s{ color : #ff0000 }</style><p>   deep   </p>"></iframe>
<iframe srcdoc="<p>bare</p>"></iframe>

</body></html>
```

## prints {"mode":"minify","check":{"fixture":"answered"},"renderEmbeddedSource":{"fixture":"answerAll"}}: code

```
<!doctype html><html lang=en><head><title>   every embedded body   </title><style>ANSWER(css/embedded-stylesheet)</style><script type=application/json>ANSWER(json)</script><script>ANSWER(javascript/script)</script></head><body>
<p style=ANSWER(css/block-contents) onclick=ANSWER(javascript/event-handler)>styled</p>
ANSWER(svg/foreign-element)
<iframe srcdoc="ANSWER(html/srcdoc)"></iframe>
<iframe srcdoc="ANSWER(html/srcdoc)"></iframe>

</body></html>
```

## prints {"mode":"minify","check":{"fixture":"answered"},"renderEmbeddedSource":{"fixture":"answerAll"}}: check

```
{"asserted":[["css/embedded-stylesheet","json","javascript/script","css/block-contents","javascript/event-handler","svg/foreign-element","html/srcdoc","html/srcdoc"],"<!doctype html><html lang=en><head><title>   every embedded body   </title><style>ANSWER(css/embedded-stylesheet)</style><script type=application/json>ANSWER(json)</script><script>ANSWER(javascript/script)</script></head><body>\n<p style=ANSWER(css/block-contents) onclick=ANSWER(javascript/event-handler)>styled</p>\nANSWER(svg/foreign-element)\n<iframe srcdoc=\"ANSWER(html/srcdoc)\"></iframe>\n<iframe srcdoc=\"ANSWER(html/srcdoc)\"></iframe>\n\n</body></html>"]}
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html lang="en">
<head>
<title>   every embedded body   </title>
<style>
  /* a comment */
  .a { color : #ff0000 ; margin : 10px 10px 10px 10px }
  .svg { background : url("data:image/svg+xml,<svg>   <rect  fill='red' />   </svg>") }
  .css { background : url("data:text/css,.i {  color : #ff0000  }") }
  .html { background : url("data:text/html,<div>  <!-- x -->  <p>hi</p>  </div>") }
  .json { background : url('data:application/json,{ "a" :  1 }') }
  .js { background : url("data:text/javascript,var  a  =  1 ;") }
  .b64 { background : url("data:text/css;base64,LmlubmVyIHsgIGNvbG9yIDogI2ZmMDAwMCAgfQ==") }
  .png { background : url("data:image/png;base64,AAAA") }
</style>
<script type="application/json">  { "a" :  1 , "b" : [ 1 , 2 ] }  </script>
<script>  var  a  =  1 ;  function  f ( ) { return  a }  </script>
</head>
<body>
<p style="  COLOR : #ff0000 ;  margin : 10px 10px 10px 10px  " onclick="  f( 1 )  ;  g( 2 )  ;  h( 3 )  ">styled</p>
<svg viewBox="0 0 2 2">   <rect  fill="red"  />   </svg>
<iframe srcdoc="&lt;!-- c --&gt;&lt;style&gt;.s{ color : #ff0000 }&lt;/style&gt;&lt;p&gt;   deep   &lt;/p&gt;"></iframe>
<iframe srcdoc=&lt;p&gt;bare&lt;/p&gt;></iframe>
</body>
</html>
```
