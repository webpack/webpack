## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,41] attr[47,54|56,61|55,56|61,62]" open[41,63|42,46] text[63,65] open[65,72|66,71] text[72,82] close[82,90|84,89] text[90,92] attr[98,101|103,113|102,103|113,114]" attr[115,119|121,132|120,121|132,133]" open[92,134|93,97] text[134,135] close[135,142|137,141] text[142,143] open[143,149|144,148] text[149,151] open[151,155|152,154] text[155,166] close[166,171|168,170] text[171,173] attr[176,181|183,188|182,183|188,189]" open[173,190|174,175] text[190,208] close[208,212|210,211] text[212,214] attr[219,222|224,234|223,224|234,235]" attr[236,239|241,245|240,241|245,246]" open[214,247|215,218] text[247,249] attr[252,256|258,264|257,258|264,265]" open[249,266|250,251] text[266,271] close[271,275|273,274] text[275,277] open[277,282|278,280|280,281]/ text[282,284] attr[291,295|297,301|296,297|301,302]" attr[303,308|310,314|309,310|314,315]" attr[316,324|-1,-1] open[284,325|285,290] text[325,327] comment[327,353|331,350|327,331]<!-- text[353,355] attr[360,362|364,367|363,364|367,368]" attr[369,379|381,394|380,381|394,395]' open[355,396|356,359] close[396,402|398,401] text[402,403] close[403,410|405,409] text[410,411] close[411,418|413,417] text[418,419] end=419
```

## parses: tree

```
Document[0,419]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,419] name="html" name[17,21] content[32,419] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,135] name="head" name[34,38] content[39,135] startTag[33,39]
      childNodes[0]: Text[39,41] value="\n\t"
      childNodes[1]: Element[41,63] name="meta" selfClosing name[42,46] content[63,63] startTag[41,63]
        attributes: Attribute[47,62] name="charset" value="UTF-8" name[47,54] value[56,61]
      childNodes[2]: Text[63,65] value="\n\t"
      childNodes[3]: Element[65,90] name="title" name[66,71] content[72,82] startTag[65,72] endTag[82,90]
        childNodes: Text[72,82] value="Basic Test"
      childNodes[4]: Text[90,92] value="\n\t"
      childNodes[5]: Element[92,134] name="link" selfClosing name[93,97] content[134,134] startTag[92,134]
        attributes[0]: Attribute[98,114] name="rel" value="stylesheet" name[98,101] value[103,113]
        attributes[1]: Attribute[115,133] name="href" value="./style.css" name[115,119] value[121,132]
      childNodes[6]: Text[134,135] value="\n"
    childNodes[1]: Text[142,143] value="\n"
    childNodes[2]: Element[143,419] name="body" name[144,148] content[149,419] startTag[143,149]
      childNodes[0]: Text[149,151] value="\n\t"
      childNodes[1]: Element[151,171] name="h1" name[152,154] content[155,166] startTag[151,155] endTag[166,171]
        childNodes: Text[155,166] value="Hello World"
      childNodes[2]: Text[171,173] value="\n\t"
      childNodes[3]: Element[173,212] name="p" name[174,175] content[190,208] startTag[173,190] endTag[208,212]
        attributes: Attribute[176,189] name="class" value="intro" name[176,181] value[183,188]
        childNodes: Text[190,208] value="Welcome to webpack"
      childNodes[4]: Text[212,214] value="\n\t"
      childNodes[5]: Element[214,247] name="img" selfClosing name[215,218] content[247,247] startTag[214,247]
        attributes[0]: Attribute[219,235] name="src" value="./logo.png" name[219,222] value[224,234]
        attributes[1]: Attribute[236,246] name="alt" value="Logo" name[236,239] value[241,245]
      childNodes[6]: Text[247,249] value="\n\t"
      childNodes[7]: Element[249,275] name="a" name[250,251] content[266,271] startTag[249,266] endTag[271,275]
        attributes: Attribute[252,265] name="href" value="/about" name[252,256] value[258,264]
        childNodes: Text[266,271] value="About"
      childNodes[8]: Text[275,277] value="\n\t"
      childNodes[9]: Element[277,282] name="br" selfClosing name[278,280] content[282,282] startTag[277,282]
      childNodes[10]: Text[282,284] value="\n\t"
      childNodes[11]: Element[284,325] name="input" selfClosing name[285,290] content[325,325] startTag[284,325]
        attributes[0]: Attribute[291,302] name="type" value="text" name[291,295] value[297,301]
        attributes[1]: Attribute[303,315] name="value" value="test" name[303,308] value[310,314]
        attributes[2]: Attribute[316,324] name="disabled" name[316,324]
      childNodes[12]: Text[325,327] value="\n\t"
      childNodes[13]: Comment[327,353] value=" This is a comment "
      childNodes[14]: Text[353,355] value="\n\t"
      childNodes[15]: Element[355,402] name="div" name[356,359] content[396,396] startTag[355,396] endTag[396,402]
        attributes[0]: Attribute[360,368] name="id" value="app" name[360,362] value[364,367]
        attributes[1]: Attribute[369,395] name="data-value" value="single-quoted" name[369,379] value[381,394]
      childNodes[16]: Text[402,419] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head>
	<meta charset="UTF-8" />
	<title>Basic Test</title>
	<link rel="stylesheet" href="./style.css" />
</head>
<body>
	<h1>Hello World</h1>
	<p class="intro">Welcome to webpack</p>
	<img src="./logo.png" alt="Logo" />
	<a href="/about">About</a>
	<br />
	<input type="text" value="test" disabled />
	<!-- This is a comment -->
	<div id="app" data-value="single-quoted"></div>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><meta charset=UTF-8><title>Basic Test</title><link rel=stylesheet href=./style.css></head><body>
	<h1>Hello World</h1>
	<p class=intro>Welcome to webpack</p>
	<img src=./logo.png alt=Logo>
	<a href=/about>About</a>
	<br>
	<input type=text value=test disabled>
	
	<div id=app data-value=single-quoted></div>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<title>Basic Test</title>
	<link rel="stylesheet" href="./style.css">
</head>
<body>
	<h1>Hello World</h1>
	<p class="intro">Welcome to webpack</p>
	<img src="./logo.png" alt="Logo">
	<a href="/about">About</a>
	<br/>
	<input type="text" value="test" disabled>
	<!-- This is a comment -->
	<div id="app" data-value='single-quoted'></div>
</body>
</html>

```
