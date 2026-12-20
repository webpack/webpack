## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,23|17,22] text[23,26] close[26,34|28,33] text[34,35] comment[35,194|39,191|35,39]<!-- text[194,195] attr[200,205|207,218|206,207|218,219]" open[195,220|196,199] text[220,260] close[260,266|262,265] text[266,267] attr[272,277|279,284|278,279|284,285]" open[267,286|268,271] text[286,300] close[300,306|302,305] text[306,307] attr[312,317|319,328|318,319|328,329]" open[307,330|308,311] text[330,340] close[340,346|342,345] text[346,347] attr[352,357|359,365|358,359|365,366]' open[347,367|348,351] text[367,382] close[382,388|384,387] text[388,389] attr[394,399|401,411|400,401|411,412]" open[389,413|390,393] text[413,425] close[425,431|427,430] text[431,432] attr[437,442|444,457|443,444|457,458]" open[432,459|433,436] text[459,498] close[498,504|500,503] text[504,505] attr[510,515|517,523|516,517|523,524]" open[505,525|506,509] text[525,551] close[551,557|553,556] text[557,558] attr[563,568|570,587|569,570|587,588]" open[558,589|559,562] text[589,619] close[619,625|621,624] text[625,626] attr[631,636|638,657|637,638|657,658]" open[626,659|627,630] text[659,698] close[698,704|700,703] text[704,705] open[705,712|706,711] text[712,721] close[721,729|723,728] text[729,730] open[730,737|731,736] text[737,745] close[745,753|747,752] text[753,754] open[754,761|755,760] text[761,781] close[781,789|783,788] text[789,790] end=790
```

## parses: tree

```
Document[0,790]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,34] name="title" name[17,22] content[23,26] startTag[16,23] endTag[26,34]
        childNodes: Text[23,26] value="css"
      childNodes[1]: Text[34,35] value="\n"
      childNodes[2]: Comment[35,194] value=" Each value below is a whole stylesheet to the CSS minifier, ending inside\n     what it left open (CSS Syntax 4.3, 5.4): the tokenizer closes it there. "
      childNodes[3]: Text[194,195] value="\n"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[195,266] name="div" name[196,199] content[220,260] startTag[195,220] endTag[260,266]
        attributes: Attribute[200,219] name="style" value="--x:lab(50%" name[200,205] value[207,218]
        childNodes: Text[220,260] value="a custom property left inside a function"
      childNodes[1]: Text[266,267] value="\n"
      childNodes[2]: Element[267,306] name="div" name[268,271] content[286,300] startTag[267,286] endTag[300,306]
        attributes: Attribute[272,285] name="style" value="--x:[" name[272,277] value[279,284]
        childNodes: Text[286,300] value="inside a block"
      childNodes[3]: Text[306,307] value="\n"
      childNodes[4]: Element[307,346] name="div" name[308,311] content[330,340] startTag[307,330] endTag[340,346]
        attributes: Attribute[312,329] name="style" value="--x:f(g(x" name[312,317] value[319,328]
        childNodes: Text[330,340] value="inside two"
      childNodes[5]: Text[346,347] value="\n"
      childNodes[6]: Element[347,388] name="div" name[348,351] content[367,382] startTag[347,367] endTag[382,388]
        attributes: Attribute[352,366] name="style" value="--s:\"x" name[352,357] value[359,365]
        childNodes: Text[367,382] value="inside a string"
      childNodes[7]: Text[388,389] value="\n"
      childNodes[8]: Element[389,431] name="div" name[390,393] content[413,425] startTag[389,413] endTag[425,431]
        attributes: Attribute[394,412] name="style" value="--u:url(#x" name[394,399] value[401,411]
        childNodes: Text[413,425] value="inside a url"
      childNodes[9]: Text[431,432] value="\n"
      childNodes[10]: Element[432,504] name="div" name[433,436] content[459,498] startTag[432,459] endTag[498,504]
        attributes: Attribute[437,458] name="style" value="--x:f(\")" name[437,442] value[444,457]
        childNodes: Text[459,498] value="inside a string that ends on the closer"
      childNodes[11]: Text[504,505] value="\n"
      childNodes[12]: Element[505,557] name="div" name[506,509] content[525,551] startTag[505,525] endTag[551,557]
        attributes: Attribute[510,524] name="style" value="--x:a\\" name[510,515] value[517,523]
        childNodes: Text[525,551] value="after a dangling backslash"
      childNodes[13]: Text[557,558] value="\n"
      childNodes[14]: Element[558,625] name="div" name[559,562] content[589,619] startTag[558,589] endTag[619,625]
        attributes: Attribute[563,588] name="style" value="background:URL(#i" name[563,568] value[570,587]
        childNodes: Text[589,619] value="a url folded on the first pass"
      childNodes[15]: Text[625,626] value="\n"
      childNodes[16]: Element[626,704] name="div" name[627,630] content[659,698] startTag[626,659] endTag[698,704]
        attributes: Attribute[631,658] name="style" value="background:url( #x\\" name[631,636] value[638,657]
        childNodes: Text[659,698] value="a url padded, with a dangling backslash"
      childNodes[17]: Text[704,705] value="\n"
      childNodes[18]: Element[705,729] name="style" name[706,711] content[712,721] startTag[705,712] endTag[721,729]
        childNodes: Text[712,721] value=".a{--x:f("
      childNodes[19]: Text[729,730] value="\n"
      childNodes[20]: Element[730,753] name="style" name[731,736] content[737,745] startTag[730,737] endTag[745,753]
        childNodes: Text[737,745] value=".b{&:is("
      childNodes[21]: Text[753,754] value="\n"
      childNodes[22]: Element[754,789] name="style" name[755,760] content[761,781] startTag[754,761] endTag[781,789]
        childNodes: Text[761,781] value=".c{color:red;/* open"
      childNodes[23]: Text[789,790] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<title>css</title>
<!-- Each value below is a whole stylesheet to the CSS minifier, ending inside
     what it left open (CSS Syntax 4.3, 5.4): the tokenizer closes it there. -->
<div style="--x:lab(50%">a custom property left inside a function</div>
<div style="--x:[">inside a block</div>
<div style="--x:f(g(x">inside two</div>
<div style="--s:&quot;x">inside a string</div>
<div style="--u:url(#x">inside a url</div>
<div style="--x:f(&quot;)">inside a string that ends on the closer</div>
<div style="--x:a\">after a dangling backslash</div>
<div style="background:URL(#i">a url folded on the first pass</div>
<div style="background:url( #x\">a url padded, with a dangling backslash</div>
<style>.a{--x:f(</style>
<style>.b{&:is(</style>
<style>.c{color:red;/* open</style>

```

## prints {"mode":"minify"}: code

```
<!doctype html><title>css</title><div style=--x:lab(50%>a custom property left inside a function</div>
<div style=--x:[>inside a block</div>
<div style=--x:f(g(x>inside two</div>
<div style='--s:"x'>inside a string</div>
<div style=--u:url(#x>inside a url</div>
<div style='--x:f(")'>inside a string that ends on the closer</div>
<div style=--x:a\>after a dangling backslash</div>
<div style=background:URL(#i>a url folded on the first pass</div>
<div style="background:url( #x\">a url padded, with a dangling backslash</div>
<style>.a{--x:f(</style>
<style>.b{&:is(</style>
<style>.c{color:red;/* open</style>

```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<!doctype html><title>css</title><div style=--x:lab(50%>a custom property left inside a function</div>
<div style=--x:[>inside a block</div>
<div style=--x:f(g(x>inside two</div>
<div style='--s:"x'>inside a string</div>
<div style=--u:url(#x>inside a url</div>
<div style='--x:f(")'>inside a string that ends on the closer</div>
<div style=--x:a�>after a dangling backslash</div>
<div style=background:url(#i)>a url folded on the first pass</div>
<div style=background:url(#x�)>a url padded, with a dangling backslash</div>
<style>.a{--x:f(</style>
<style>.b{&:is()}</style>
<style>.c{color:red}</style>

```

## prints {"mode":"copy"}: code

```
<!doctype html>
<title>css</title>
<!-- Each value below is a whole stylesheet to the CSS minifier, ending inside
     what it left open (CSS Syntax 4.3, 5.4): the tokenizer closes it there. -->
<div style="--x:lab(50%">a custom property left inside a function</div>
<div style="--x:[">inside a block</div>
<div style="--x:f(g(x">inside two</div>
<div style='--s:"x'>inside a string</div>
<div style="--u:url(#x">inside a url</div>
<div style="--x:f(&quot;)">inside a string that ends on the closer</div>
<div style="--x:a\">after a dangling backslash</div>
<div style="background:URL(#i">a url folded on the first pass</div>
<div style="background:url( #x\">a url padded, with a dangling backslash</div>
<style>.a{--x:f(</style>
<style>.b{&:is(</style>
<style>.c{color:red;/* open</style>

```
