## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,41] comment[41,67|45,64|41,45]<!-- text[67,69] open[69,76|70,75] text[76,93] close[93,101|95,100] text[101,102] close[102,109|104,108] text[109,110] open[110,116|111,115] text[116,118] comment[118,156|122,153|118,122]<!-- text[156,158] open[158,161|159,160] text[161,167] open[167,170|168,169] text[170,175] close[175,179|177,178] text[179,193] close[193,197|195,196] text[197,199] open[199,203|200,202] text[203,206] open[206,210|207,209] text[210,216] open[216,220|217,219] text[220,225] close[225,230|227,229] text[230,232] open[232,237|233,236] text[237,261] close[261,267|263,266] text[267,269] open[269,276|270,275] open[276,280|277,279] open[280,284|281,283] text[284,285] open[285,289|286,288] text[289,290] close[290,298|292,297] text[298,300] comment[300,377|304,374|300,304]<!-- text[377,379] open[379,382|380,381] warning[383,389]:control-character-reference text[382,390] close[390,394|392,393] text[394,396] comment[396,531|400,528|396,400]<!-- text[531,533] attr[536,538|540,551|539,540|551,552]" attr[553,558|560,597|559,560|597,598]" open[533,599|534,535] text[599,604] close[604,608|606,607] text[608,610] comment[610,689|614,686|610,614]<!-- text[689,691] attr[694,696|698,716|697,698|716,717]" attr[718,723|725,756|724,725|756,757]' open[691,758|692,693] text[758,759] close[759,763|761,762] text[763,765] comment[765,841|769,838|765,769]<!-- text[841,843] attr[846,848|850,868|849,850|868,869]" attr[870,875|877,902|876,877|902,903]" open[843,904|844,845] text[904,905] close[905,909|907,908] text[909,911] comment[911,989|915,986|911,915]<!-- text[989,991] attr[999,1001|1003,1015|1002,1003|1015,1016]" open[991,1017|992,998] text[1017,1020] open[1020,1028|1021,1027] open[1028,1045|1029,1044] close[1045,1063|1047,1062] close[1063,1072|1065,1071] text[1072,1075] open[1075,1083|1076,1082] text[1083,1086] close[1086,1095|1088,1094] text[1095,1098] open[1098,1106|1099,1105] text[1106,1109] close[1109,1118|1111,1117] text[1118,1120] close[1120,1129|1122,1128] text[1129,1130] close[1130,1137|1132,1136] text[1137,1138] close[1138,1145|1140,1144] text[1145,1146] end=1146
```

## parses: tree

```
Document[0,1146]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,1146] name="html" name[17,21] content[32,1146] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,102] name="head" name[34,38] content[39,102] startTag[33,39]
      childNodes[0]: Text[39,41] value="\n\t"
      childNodes[1]: Comment[41,67] value=" drop this comment "
      childNodes[2]: Text[67,69] value="\n\t"
      childNodes[3]: Element[69,101] name="title" name[70,75] content[76,93] startTag[69,76] endTag[93,101]
        childNodes: Text[76,93] value="Minify & Test"
      childNodes[4]: Text[101,102] value="\n"
    childNodes[1]: Text[109,110] value="\n"
    childNodes[2]: Element[110,1146] name="body" name[111,115] content[116,1146] startTag[110,116]
      childNodes[0]: Text[116,118] value="\n\t"
      childNodes[1]: Comment[118,156] value="[if IE]><p>ie only</p><![endif]"
      childNodes[2]: Text[156,158] value="\n\t"
      childNodes[3]: Element[158,197] name="p" name[159,160] content[161,193] startTag[158,161] endTag[193,197]
        childNodes[0]: Text[161,167] value="Hello "
        childNodes[1]: Element[167,179] name="b" name[168,169] content[170,175] startTag[167,170] endTag[175,179]
          childNodes: Text[170,175] value="world"
        childNodes[2]: Text[179,193] value=" & friends"
      childNodes[4]: Text[197,199] value="\n\t"
      childNodes[5]: Element[199,230] name="ul" name[200,202] content[203,225] startTag[199,203] endTag[225,230]
        childNodes[0]: Text[203,206] value="\n\t\t"
        childNodes[1]: Element[206,216] name="li" name[207,209] content[210,216] startTag[206,210]
          childNodes: Text[210,216] value="one\n\t\t"
        childNodes[2]: Element[216,225] name="li" name[217,219] content[220,225] startTag[216,220]
          childNodes: Text[220,225] value="two\n\t"
      childNodes[6]: Text[230,232] value="\n\t"
      childNodes[7]: Element[232,267] name="pre" name[233,236] content[237,261] startTag[232,237] endTag[261,267]
        childNodes: Text[237,261] value="  preformatted\n   text\n"
      childNodes[8]: Text[267,269] value="\n\t"
      childNodes[9]: Element[269,298] name="table" name[270,275] content[276,290] startTag[269,276] endTag[290,298]
        childNodes: Element[276,298] name="tbody" name[277,279] content[280,298]
          childNodes: Element[276,298] name="tr" name[277,279] content[280,298] startTag[276,280]
            childNodes[0]: Element[280,285] name="td" name[281,283] content[284,285] startTag[280,284]
              childNodes: Text[284,285] value="a"
            childNodes[1]: Element[285,298] name="td" name[286,288] content[289,298] startTag[285,289]
              childNodes: Text[289,290] value="b"
      childNodes[10]: Text[298,300] value="\n\t"
      childNodes[11]: Comment[300,377] value=" a CR the parser rewrites to LF unless it stays a character reference "
      childNodes[12]: Text[377,379] value="\n\t"
      childNodes[13]: Element[379,394] name="p" name[380,381] content[382,390] startTag[379,382] endTag[390,394]
        childNodes: Text[382,390] value="A\rB"
      childNodes[14]: Text[394,396] value="\n\t"
      childNodes[15]: Comment[396,531] value=" a `}` in a style attribute is part of a bad declaration, not the end of a\n\t     rule, so the declarations after it still apply "
      childNodes[16]: Text[531,533] value="\n\t"
      childNodes[17]: Element[533,608] name="p" name[534,535] content[599,604] startTag[533,599] endTag[604,608]
        attributes[0]: Attribute[536,552] name="id" value="brace-style" name[536,538] value[540,551]
        attributes[1]: Attribute[553,598] name="style" value="background:red;};background:limegreen" name[553,558] value[560,597]
        childNodes: Text[599,604] value="green"
      childNodes[18]: Text[608,610] value="\n\t"
      childNodes[19]: Comment[610,689] value=" ...and one inside a string is not a `}` in the declaration list at all "
      childNodes[20]: Text[689,691] value="\n\t"
      childNodes[21]: Element[691,763] name="p" name[692,693] content[758,759] startTag[691,758] endTag[759,763]
        attributes[0]: Attribute[694,717] name="id" value="quoted-brace-style" name[694,696] value[698,716]
        attributes[1]: Attribute[718,757] name="style" value="content:\"}\";color:red;color:red" name[718,723] value[725,756]
        childNodes: Text[758,759] value="x"
      childNodes[22]: Text[763,765] value="\n\t"
      childNodes[23]: Comment[765,841] value=" a value ending inside a comment would swallow the wrapper's own `}` "
      childNodes[24]: Text[841,843] value="\n\t"
      childNodes[25]: Element[843,909] name="p" name[844,845] content[904,905] startTag[843,904] endTag[905,909]
        attributes[0]: Attribute[846,869] name="id" value="open-comment-style" name[846,848] value[850,868]
        attributes[1]: Attribute[870,903] name="style" value="color:red;/* never closed" name[870,875] value[877,902]
        childNodes: Text[904,905] value="x"
      childNodes[26]: Text[909,911] value="\n\t"
      childNodes[27]: Comment[911,989] value=" the engine mirrors the selected option into this; the source does not "
      childNodes[28]: Text[989,991] value="\n\t"
      childNodes[29]: Element[991,1129] name="select" name[992,998] content[1017,1120] startTag[991,1017] endTag[1120,1129]
        attributes: Attribute[999,1016] name="id" value="customizable" name[999,1001] value[1003,1015]
        childNodes[0]: Text[1017,1020] value="\n\t\t"
        childNodes[1]: Element[1020,1072] name="button" name[1021,1027] content[1028,1063] startTag[1020,1028] endTag[1063,1072]
          childNodes: Element[1028,1063] name="selectedcontent" name[1029,1044] content[1045,1045] startTag[1028,1045] endTag[1045,1063]
            childNodes: Text[1083,1086] value="one"
        childNodes[2]: Text[1072,1075] value="\n\t\t"
        childNodes[3]: Element[1075,1095] name="option" name[1076,1082] content[1083,1086] startTag[1075,1083] endTag[1086,1095]
          childNodes: Text[1083,1086] value="one"
        childNodes[4]: Text[1095,1098] value="\n\t\t"
        childNodes[5]: Element[1098,1118] name="option" name[1099,1105] content[1106,1109] startTag[1098,1106] endTag[1109,1118]
          childNodes: Text[1106,1109] value="two"
        childNodes[6]: Text[1118,1120] value="\n\t"
      childNodes[30]: Text[1129,1146] value="\n\n\n"
```

## parses: errors

```
warning[383,389]:control-character-reference
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en"><head>
	<!-- drop this comment -->
	<title>Minify &amp; Test</title>
</head>
<body>
	<!--[if IE]><p>ie only</p><![endif]-->
	<p>Hello <b>world</b> &amp; friends</p>
	<ul>
		<li>one
		</li><li>two
	</li></ul>
	<pre>
  preformatted
   text
</pre>
	<table><tr><td>a</td><td>b</td></tr></table>
	<!-- a CR the parser rewrites to LF unless it stays a character reference -->
	<p>A&#x0D;B</p>
	<!-- a `}` in a style attribute is part of a bad declaration, not the end of a
	     rule, so the declarations after it still apply -->
	<p id="brace-style" style="background:red;};background:limegreen">green</p>
	<!-- ...and one inside a string is not a `}` in the declaration list at all -->
	<p id="quoted-brace-style" style="content:&quot;}&quot;;color:red;color:red">x</p>
	<!-- a value ending inside a comment would swallow the wrapper's own `}` -->
	<p id="open-comment-style" style="color:red;/* never closed">x</p>
	<!-- the engine mirrors the selected option into this; the source does not -->
	<select id="customizable">
		<button><selectedcontent></selectedcontent></button>
		<option>one</option>
		<option>two</option>
	</select>


</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><title>Minify & Test</title></head><body>
	<!--[if IE]><p>ie only</p><![endif]-->
	<p>Hello <b>world</b> & friends</p>
	<ul>
		<li>one
		<li>two
	</ul>
	<pre>  preformatted
   text
</pre>
	<table><tr><td>a<td>b</table>
	
	<p>A&#13;B</p>
	
	<p id=brace-style style=background:red;};background:limegreen>green</p>
	
	<p id=quoted-brace-style style='content:"}";color:red;color:red'>x</p>
	
	<p id=open-comment-style style="color:red;/* never closed">x</p>
	
	<select id=customizable>
		<button><selectedcontent></selectedcontent></button>
		<option>one</option>
		<option>two</option>
	</select>


</body></html>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<!doctype html><html lang=en><head><title>Minify & Test</title></head><body>
	<!--[if IE]><p>ie only</p><![endif]-->
	<p>Hello <b>world</b> & friends</p>
	<ul>
		<li>one
		<li>two
	</ul>
	<pre>  preformatted
   text
</pre>
	<table><tr><td>a<td>b</table>
	
	<p>A&#13;B</p>
	
	<p id=brace-style style=background:#32cd32>green</p>
	
	<p id=quoted-brace-style style='content:"}";color:red'>x</p>
	
	<p id=open-comment-style style=color:red>x</p>
	
	<select id=customizable>
		<button><selectedcontent></selectedcontent></button>
		<option>one</option>
		<option>two</option>
	</select>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
	<!-- drop this comment -->
	<title>Minify &amp; Test</title>
</head>
<body>
	<!--[if IE]><p>ie only</p><![endif]-->
	<p>Hello <b>world</b> &amp; friends</p>
	<ul>
		<li>one
		<li>two
	</ul>
	<pre>
  preformatted
   text
</pre>
	<table><tr><td>a<td>b</table>
	<!-- a CR the parser rewrites to LF unless it stays a character reference -->
	<p>A&#x0D;B</p>
	<!-- a `}` in a style attribute is part of a bad declaration, not the end of a
	     rule, so the declarations after it still apply -->
	<p id="brace-style" style="background:red;};background:limegreen">green</p>
	<!-- ...and one inside a string is not a `}` in the declaration list at all -->
	<p id="quoted-brace-style" style='content:"}";color:red;color:red'>x</p>
	<!-- a value ending inside a comment would swallow the wrapper's own `}` -->
	<p id="open-comment-style" style="color:red;/* never closed">x</p>
	<!-- the engine mirrors the selected option into this; the source does not -->
	<select id="customizable">
		<button><selectedcontent></selectedcontent></button>
		<option>one</option>
		<option>two</option>
	</select>
</body>
</html>

```
