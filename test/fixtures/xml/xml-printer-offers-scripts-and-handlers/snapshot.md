## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,49|51,77|50,51|77,78]" attr[79,85|87,99|86,87|99,100]" attr[101,108|110,111|109,110|111,112]" open[0,113|1,4] text[113,115] attr[123,127|129,139|128,129|139,140]" open[115,141|116,122] text[141,151] close[151,160|153,159] text[160,162] attr[170,174|176,182|175,176|182,183]" open[162,184|163,169] text[184,200] close[200,209|202,208] text[209,211] open[211,223|212,222] text[223,237] close[237,250|239,249] text[250,252] attr[260,270|272,283|271,272|283,284]" attr[285,296|298,326|297,298|326,327]" open[252,328|253,259] text[328,338] close[338,347|340,346] text[347,349] open[349,357|350,356] text[357,359] close[359,368|361,367] text[368,370] attr[379,386|388,399|387,388|399,400]" attr[401,406|408,429|407,408|429,430]" open[370,432|371,378|430,431]/ text[432,434] attr[440,447|449,479|448,449|479,480]" open[434,482|435,439|480,481]/ text[482,484] attr[490,495|497,505|496,497|505,506]" attr[507,513|515,528|514,515|528,529]" open[484,530|485,489] open[530,538|531,537] text[538,549] close[549,558|551,557] close[558,565|560,564] text[565,566] close[566,572|568,571] text[572,573] end=573
```

## parses: tree

```
Document[0,573]
  childNodes: Element[0,572] name="svg" name[1,4] content[113,566] startTag[0,113] endTag[566,572]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,78] name="xmlns:svg" value="http://www.w3.org/2000/svg" name[40,49] value[51,77]
    attributes[2]: Attribute[79,100] name="onload" value="  long ( )  " name[79,85] value[87,99]
    attributes[3]: Attribute[101,112] name="onclick" value="x" name[101,108] value[110,111]
    childNodes[0]: Text[113,115] value="\n\t"
    childNodes[1]: Element[115,160] name="script" name[116,122] content[141,151] startTag[115,141] endTag[151,160]
      attributes: Attribute[123,140] name="type" value="text/plain" name[123,127] value[129,139]
      childNodes: Text[141,151] value=" data ( ) "
    childNodes[2]: Text[160,162] value="\n\t"
    childNodes[3]: Element[162,209] name="script" name[163,169] content[184,200] startTag[162,184] endTag[200,209]
      attributes: Attribute[170,183] name="type" value="module" name[170,174] value[176,182]
      childNodes: Text[184,200] value=" import ( \"a\" ) "
    childNodes[4]: Text[209,211] value="\n\t"
    childNodes[5]: Element[211,250] name="svg:script" name[212,222] content[223,237] startTag[211,223] endTag[237,250]
      childNodes: Text[223,237] value=" prefixed ( ) "
    childNodes[6]: Text[250,252] value="\n\t"
    childNodes[7]: Element[252,347] name="script" name[253,259] content[328,338] startTag[252,328] endTag[338,347]
      attributes[0]: Attribute[260,284] name="xlink:href" value="external.js" name[260,270] value[272,283]
      attributes[1]: Attribute[285,327] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[285,296] value[298,326]
      childNodes: Text[328,338] value=" kept ( ) "
    childNodes[8]: Text[347,349] value="\n\t"
    childNodes[9]: Element[349,368] name="script" name[350,356] content[357,359] startTag[349,357] endTag[359,368]
      childNodes: Text[357,359] value="  "
    childNodes[10]: Text[368,370] value="\n\t"
    childNodes[11]: Element[370,432] name="animate" selfClosing name[371,378] content[432,432] startTag[370,432]
      attributes[0]: Attribute[379,400] name="onbegin" value=" begun ( ) " name[379,386] value[388,399]
      attributes[1]: Attribute[401,430] name="onfoo" value=" not ( a , handler ) " name[401,406] value[408,429]
    childNodes[12]: Text[432,434] value="\n\t"
    childNodes[13]: Element[434,482] name="rect" selfClosing name[435,439] content[482,482] startTag[434,482]
      attributes: Attribute[440,480] name="onclick" value=" pick ( 'a' , \"b\" ) " name[440,447] value[449,479]
    childNodes[14]: Text[482,484] value="\n\t"
    childNodes[15]: Element[484,565] name="data" name[485,489] content[530,558] startTag[484,530] endTag[558,565]
      attributes[0]: Attribute[490,506] name="xmlns" value="urn:data" name[490,495] value[497,505]
      attributes[1]: Attribute[507,529] name="onload" value=" not ( svg ) " name[507,513] value[515,528]
      childNodes: Element[530,558] name="script" name[531,537] content[538,549] startTag[530,538] endTag[549,558]
        childNodes: Text[538,549] value=" other ( ) "
    childNodes[16]: Text[565,566] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg
  xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg"
  onload="  long ( )  " onclick="x"
>
	<script type="text/plain"> data ( ) </script>
	<script type="module"> import ( "a" ) </script>
	<svg:script> prefixed ( ) </svg:script>
	<script xlink:href="external.js" xmlns:xlink="http://www.w3.org/1999/xlink"> kept ( ) </script>
	<script>  </script>
	<animate onbegin=" begun ( ) " onfoo=" not ( a , handler ) "/>
	<rect onclick=" pick ( 'a' , &quot;b&quot; ) "/>
	<data xmlns="urn:data" onload=" not ( svg ) "><script> other ( ) </script></data>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" onload="  long ( )  " onclick="x">
	<script type="text/plain"> data ( ) </script>
	<script type="module"> import ( "a" ) </script>
	<svg:script> prefixed ( ) </svg:script>
	<script xlink:href="external.js" xmlns:xlink="http://www.w3.org/1999/xlink"> kept ( ) </script>
	<script>  </script>
	<animate onbegin=" begun ( ) " onfoo=" not ( a , handler ) "/>
	<rect onclick=" pick ( 'a' , &quot;b&quot; ) "/>
	<data xmlns="urn:data" onload=" not ( svg ) "><script> other ( ) </script></data>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" onload="  long ( )  " onclick="x">
	<script type="text/plain"> data ( ) </script>
	<script type="module"> import ( "a" ) </script>
	<svg:script> prefixed ( ) </svg:script>
	<script xlink:href="external.js" xmlns:xlink="http://www.w3.org/1999/xlink"> kept ( ) </script>
	<script>  </script>
	<animate onbegin=" begun ( ) " onfoo=" not ( a , handler ) "/>
	<rect onclick=" pick ( 'a' , &quot;b&quot; ) "/>
	<data xmlns="urn:data" onload=" not ( svg ) "><script> other ( ) </script></data>
</svg>

```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"renderEmbeddedSource":"offers"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" onload="  long ( )  " onclick="x"><script type="text/plain"> data ( ) </script><script type="module"> import ( "a" ) </script><svg:script> prefixed ( ) </svg:script><script xlink:href="external.js" xmlns:xlink="http://www.w3.org/1999/xlink"> kept ( ) </script><script>  </script><animate onbegin=" begun ( ) " onfoo=" not ( a , handler ) "/><rect onclick=" pick ( 'a' , &quot;b&quot; ) "/><data xmlns="urn:data" onload=" not ( svg ) "><script> other ( ) </script></data></svg>
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"renderEmbeddedSource":"offers"}: offers

```
javascript/event-handler:"  long ( )  " javascript/event-handler:"x" javascript/module:" import ( \"a\" ) " javascript/script:" prefixed ( ) " javascript/event-handler:" begun ( ) " javascript/event-handler:" pick ( 'a' , \"b\" ) "
```

## prints {"xml":true,"mode":"minify","collapseWhitespace":true,"renderEmbeddedSource":{"name":"answers","options":{"javascript":"JS"}}}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:svg="http://www.w3.org/2000/svg" onload="JS" onclick="x"><script type="text/plain"> data ( ) </script><script type="module">JS</script><svg:script>JS</svg:script><script xlink:href="external.js" xmlns:xlink="http://www.w3.org/1999/xlink"> kept ( ) </script><script>  </script><animate onbegin="JS" onfoo=" not ( a , handler ) "/><rect onclick="JS"/><data xmlns="urn:data" onload=" not ( svg ) "><script> other ( ) </script></data></svg>
```
