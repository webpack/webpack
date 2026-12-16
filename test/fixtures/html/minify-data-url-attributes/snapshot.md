## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] text[29,30] open[30,37|31,36] text[37,61] close[61,69|63,68] text[69,70] close[70,77|72,76] text[77,78] open[78,84|79,83] text[84,85] attr[93,97|99,132|98,99|132,133]' open[85,134|86,92] close[134,143|136,142] text[143,144] attr[147,151|153,203|152,153|203,204]' open[144,205|145,146] text[205,209] close[209,213|211,212] text[213,214] attr[222,225|227,266|226,227|266,267]" open[214,268|215,221] close[268,277|270,276] text[277,278] attr[283,286|288,314|287,288|314,315]" attr[316,319|321,321|320,321|321,322]" open[278,323|279,282] text[323,324] attr[327,332|334,370|333,334|370,371]' open[324,372|325,326] text[372,376] close[376,380|378,379] text[380,381] close[381,388|383,387] text[388,389] close[389,396|391,395] text[396,397] end=397
```

## parses: tree

```
Document[0,397]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,397] name="html" name[17,21] content[22,397] startTag[16,22]
    childNodes[0]: Element[23,70] name="head" name[24,28] content[29,70] startTag[23,29]
      childNodes[0]: Text[29,30] value="\n"
      childNodes[1]: Element[30,69] name="title" name[31,36] content[37,61] startTag[30,37] endTag[61,69]
        childNodes: Text[37,61] value="data: URLs in attributes"
      childNodes[2]: Text[69,70] value="\n"
    childNodes[1]: Text[77,78] value="\n"
    childNodes[2]: Element[78,397] name="body" name[79,83] content[84,397] startTag[78,84]
      childNodes[0]: Text[84,85] value="\n"
      childNodes[1]: Element[85,143] name="object" name[86,92] content[134,134] startTag[85,134] endTag[134,143]
        attributes: Attribute[93,133] name="data" value="data:application/json,{ \"a\" : 1 }" name[93,97] value[99,132]
      childNodes[2]: Text[143,144] value="\n"
      childNodes[3]: Element[144,213] name="a" name[145,146] content[205,209] startTag[144,205] endTag[209,213]
        attributes: Attribute[147,204] name="href" value="data:application/json,{ \"b\" : \"'\" }" name[147,151] value[153,203]
        childNodes: Text[205,209] value="json"
      childNodes[4]: Text[213,214] value="\n"
      childNodes[5]: Element[214,277] name="iframe" name[215,221] content[268,268] startTag[214,268] endTag[268,277]
        attributes: Attribute[222,267] name="src" value="data:text/html,<p>a<!-- dropped --></p>" name[222,225] value[227,266]
      childNodes[6]: Text[277,278] value="\n"
      childNodes[7]: Element[278,323] name="img" selfClosing name[279,282] content[323,323] startTag[278,323]
        attributes[0]: Attribute[283,315] name="src" value="data:image/png;base64,AAAA" name[283,286] value[288,314]
        attributes[1]: Attribute[316,322] name="alt" name[316,319] value[321,321]
      childNodes[8]: Text[323,324] value="\n"
      childNodes[9]: Element[324,380] name="p" name[325,326] content[372,376] startTag[324,372] endTag[376,380]
        attributes: Attribute[327,371] name="title" value="data:application/json,{ \"kept\" : 1 }" name[327,332] value[334,370]
        childNodes: Text[372,376] value="text"
      childNodes[10]: Text[380,397] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
<head>
<title>data: URLs in attributes</title>
</head>
<body>
<object data='data:application/json,{ "a" : 1 }'></object>
<a href="data:application/json,{ &quot;b&quot; : &quot;'&quot; }">json</a>
<iframe src="data:text/html,<p>a<!-- dropped --></p>"></iframe>
<img src="data:image/png;base64,AAAA" alt="" />
<p title='data:application/json,{ "kept" : 1 }'>text</p>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>data: URLs in attributes</title></head><body>
<object data='data:application/json,{ "a" : 1 }'></object>
<a href='data:application/json,{ "b" : "&#39;" }'>json</a>
<iframe src="data:text/html,<p>a<!-- dropped --></p>"></iframe>
<img src=data:image/png;base64,AAAA alt>
<p title='data:application/json,{ "kept" : 1 }'>text</p>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<head>
<title>data: URLs in attributes</title>
</head>
<body>
<object data='data:application/json,{ "a" : 1 }'></object>
<a href='data:application/json,{ "b" : &quot;&apos;&quot; }'>json</a>
<iframe src="data:text/html,<p>a<!-- dropped --></p>"></iframe>
<img src="data:image/png;base64,AAAA" alt="">
<p title='data:application/json,{ "kept" : 1 }'>text</p>
</body>
</html>

```
