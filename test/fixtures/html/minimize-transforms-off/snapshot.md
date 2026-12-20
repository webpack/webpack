## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] open[39,46|40,45] text[46,47] close[47,55|49,54] close[55,62|57,61] text[62,63] open[63,69|64,68] text[69,70] comment[70,127|74,124|70,74]<!-- text[127,128] attr[131,136|138,148|137,138|148,149]" open[128,150|129,130] text[150,207] close[207,211|209,210] text[211,212] open[212,216|213,215] open[216,220|217,219] text[220,223] open[223,227|224,226] text[227,230] close[230,235|232,234] text[235,236] attr[243,251|253,261|252,253|261,262]" attr[263,267|269,273|268,269|273,274]" attr[275,283|285,289|284,285|289,290]" attr[291,296|298,306|297,298|306,307]" open[236,308|237,242] text[308,309] attr[314,320|322,327|321,322|327,328]" open[309,329|310,313] text[329,372] close[372,378|374,377] text[378,379] attr[382,386|388,394|387,388|394,395]" open[379,396|380,381] text[396,432] close[432,436|434,435] text[436,437] attr[445,449|451,467|450,451|467,468]" open[437,469|438,444] text[469,482] close[482,491|484,490] text[491,492] close[492,499|494,498] text[499,500] close[500,507|502,506] text[507,508] end=508
```

## parses: tree

```
Document[0,508]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,508] name="html" name[17,21] content[32,508] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,55] name="head" name[34,38] content[39,55] startTag[33,39]
      childNodes: Element[39,55] name="title" name[40,45] content[46,47] startTag[39,46] endTag[47,55]
        childNodes: Text[46,47] value="t"
    childNodes[1]: Text[62,63] value="\n"
    childNodes[2]: Element[63,508] name="body" name[64,68] content[69,508] startTag[63,69]
      childNodes[0]: Text[69,70] value="\n"
      childNodes[1]: Comment[70,127] value=" an inert comment, kept because `comments` is off "
      childNodes[2]: Text[127,128] value="\n"
      childNodes[3]: Element[128,211] name="p" name[129,130] content[150,207] startTag[128,150] endTag[207,211]
        attributes: Attribute[131,149] name="style" value="COLOR: red" name[131,136] value[138,148]
        childNodes: Text[150,207] value="a style attribute is minified whatever these switches say"
      childNodes[4]: Text[211,212] value="\n"
      childNodes[5]: Element[212,235] name="ul" name[213,215] content[216,230] startTag[212,216] endTag[230,235]
        childNodes[0]: Element[216,223] name="li" name[217,219] content[220,223] startTag[216,220]
          childNodes: Text[220,223] value="one"
        childNodes[1]: Element[223,230] name="li" name[224,226] content[227,230] startTag[223,227]
          childNodes: Text[227,230] value="two"
      childNodes[6]: Text[235,236] value="\n"
      childNodes[7]: Element[236,308] name="input" selfClosing name[237,242] content[308,308] startTag[236,308]
        attributes[0]: Attribute[243,262] name="disabled" value="disabled" name[243,251] value[253,261]
        attributes[1]: Attribute[263,274] name="type" value="TEXT" name[263,267] value[269,273]
        attributes[2]: Attribute[275,290] name="tabindex" value=" 03 " name[275,283] value[285,289]
        attributes[3]: Attribute[291,307] name="class" value="  b   a " name[291,296] value[298,306]
      childNodes[8]: Text[308,309] value="\n"
      childNodes[9]: Element[309,378] name="div" name[310,313] content[329,372] startTag[309,329] endTag[372,378]
        attributes: Attribute[314,328] name="data-x" value="plain" name[314,320] value[322,327]
        childNodes: Text[329,372] value="a value that could go bare keeps its quotes"
      childNodes[10]: Text[378,379] value="\n"
      childNodes[11]: Element[379,436] name="a" name[380,381] content[396,432] startTag[379,396] endTag[432,436]
        attributes: Attribute[382,395] name="href" value="  /a  " name[382,386] value[388,394]
        childNodes: Text[396,432] value="a url keeps the whitespace around it"
      childNodes[12]: Text[436,437] value="\n"
      childNodes[13]: Element[437,491] name="script" name[438,444] content[469,482] startTag[437,469] endTag[482,491]
        attributes: Attribute[445,468] name="type" value="application/json" name[445,449] value[451,467]
        childNodes: Text[469,482] value=" { \"a\" : 1 } "
      childNodes[14]: Text[491,508] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head><title>t</title></head>
<body>
<!-- an inert comment, kept because `comments` is off -->
<p style="COLOR: red"
      >a style attribute is minified whatever these switches say</p
    >
<ul><li>one</li><li>two</li></ul>
<input disabled="disabled" type="TEXT" tabindex=" 03 " class="b a" />
<div data-x="plain">a value that could go bare keeps its quotes</div>
<a href="  /a  ">a url keeps the whitespace around it</a>
<script type="application/json"> { "a" : 1 } </script>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><title>t</title></head><body>

<p style="COLOR: red">a style attribute is minified whatever these switches say</p>
<ul><li>one<li>two</ul>
<input disabled type=text tabindex=3 class="b a">
<div data-x=plain>a value that could go bare keeps its quotes</div>
<a href=/a>a url keeps the whitespace around it</a>
<script type=application/json> { "a" : 1 } </script>


</body></html>
```

## prints {"mode":"minify","transforms":{"comments":"all","normalizeAttributeQuotes":false,"normalizeEnumeratedAttributes":false,"normalizeListAttributes":false,"normalizeNumericAttributes":false,"normalizeUrlAttributes":false,"removeOptionalTags":false},"renderEmbeddedSource":"builtin"}: code

```
<!doctype html><html lang="en"><head><title>t</title></head><body>
<!-- an inert comment, kept because `comments` is off -->
<p style="color:red">a style attribute is minified whatever these switches say</p>
<ul><li>one</li><li>two</li></ul>
<input disabled="disabled" type="TEXT" tabindex=" 03 " class="  b   a ">
<div data-x="plain">a value that could go bare keeps its quotes</div>
<a href="  /a  ">a url keeps the whitespace around it</a>
<script type="application/json">{"a":1}</script>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html lang="en">
<head><title>t</title></head>
<body>
<!-- an inert comment, kept because `comments` is off -->
<p style="COLOR: red">a style attribute is minified whatever these switches say</p>
<ul><li>one<li>two</ul>
<input disabled="disabled" type="TEXT" tabindex=" 03 " class="  b   a ">
<div data-x="plain">a value that could go bare keeps its quotes</div>
<a href="  /a  ">a url keeps the whitespace around it</a>
<script type="application/json"> { "a" : 1 } </script>
</body>
</html>

```
