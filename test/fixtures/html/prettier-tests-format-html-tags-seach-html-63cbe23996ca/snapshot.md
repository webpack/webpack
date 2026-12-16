## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,42] attr[48,55|57,62|56,57|62,63]" open[42,64|43,47] text[64,67] attr[73,83|85,100|84,85|100,101]" attr[102,109|111,118|110,111|118,119]" open[67,120|68,72] text[120,123] attr[129,133|135,143|134,135|143,144]" attr[145,152|154,191|153,154|191,192]" open[123,193|124,128] text[193,196] open[196,203|197,202] text[203,211] close[211,219|213,218] text[219,220] close[220,227|222,226] text[227,228] open[228,234|229,233] text[234,235] open[235,243|236,242] text[243,246] open[246,250|247,249] attr[253,257|259,260|258,259|260,261]" open[250,262|251,252] text[262,275] close[275,279|277,278] close[279,284|281,283] text[284,293] open[293,301|294,300] text[301,306] attr[312,318|320,330|319,320|330,331]" open[306,332|307,311] text[332,339] attr[346,349|351,356|350,351|356,357]" open[339,358|340,345] text[358,373] close[373,381|375,380] text[381,388] attr[395,397|399,404|398,399|404,405]" attr[406,410|412,413|411,412|413,414]" attr[415,419|421,427|420,421|427,428]" open[388,429|389,394] text[429,436] attr[444,448|450,456|449,450|456,457]" open[436,458|437,443] text[458,461] close[461,470|463,469] text[470,475] close[475,482|477,481] text[482,485] close[485,494|487,493] text[494,498] open[498,506|499,505] close[506,515|508,514] text[515,516] close[516,525|518,524] text[525,526] close[526,533|528,532] text[533,534] close[534,541|536,540] text[541,542] end=542
```

## parses: tree

```
Document[0,542]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,542] name="html" name[17,21] content[32,542] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,220] name="head" name[34,38] content[39,220] startTag[33,39]
      childNodes[0]: Text[39,42] value="\n  "
      childNodes[1]: Element[42,64] name="meta" selfClosing name[43,47] content[64,64] startTag[42,64]
        attributes: Attribute[48,63] name="charset" value="UTF-8" name[48,55] value[57,62]
      childNodes[2]: Text[64,67] value="\n  "
      childNodes[3]: Element[67,120] name="meta" selfClosing name[68,72] content[120,120] startTag[67,120]
        attributes[0]: Attribute[73,101] name="http-equiv" value="X-UA-Compatible" name[73,83] value[85,100]
        attributes[1]: Attribute[102,119] name="content" value="IE=edge" name[102,109] value[111,118]
      childNodes[4]: Text[120,123] value="\n  "
      childNodes[5]: Element[123,193] name="meta" selfClosing name[124,128] content[193,193] startTag[123,193]
        attributes[0]: Attribute[129,144] name="name" value="viewport" name[129,133] value[135,143]
        attributes[1]: Attribute[145,192] name="content" value="width=device-width, initial-scale=1.0" name[145,152] value[154,191]
      childNodes[6]: Text[193,196] value="\n  "
      childNodes[7]: Element[196,219] name="title" name[197,202] content[203,211] startTag[196,203] endTag[211,219]
        childNodes: Text[203,211] value="Document"
      childNodes[8]: Text[219,220] value="\n"
    childNodes[1]: Text[227,228] value="\n"
    childNodes[2]: Element[228,542] name="body" name[229,233] content[234,542] startTag[228,234]
      childNodes[0]: Text[234,235] value="\n"
      childNodes[1]: Element[235,525] name="header" name[236,242] content[243,516] startTag[235,243] endTag[516,525]
        childNodes[0]: Text[243,246] value="\n  "
        childNodes[1]: Element[246,284] name="h1" name[247,249] content[250,279] startTag[246,250] endTag[279,284]
          childNodes: Element[250,279] name="a" name[251,252] content[262,275] startTag[250,262] endTag[275,279]
            attributes: Attribute[253,261] name="href" value="/" name[253,257] value[259,260]
            childNodes: Text[262,275] value="My fancy blog"
        childNodes[2]: Text[284,293] value="\n  ...\n  "
        childNodes[3]: Element[293,494] name="search" name[294,300] content[301,485] startTag[293,301] endTag[485,494]
          childNodes[0]: Text[301,306] value="\n    "
          childNodes[1]: Element[306,332] name="form" name[307,311] content[332,332] startTag[306,332]
            attributes: Attribute[312,331] name="action" value="search.php" name[312,318] value[320,330]
            childNodes[0]: Text[332,339] value="\n      "
            childNodes[1]: Element[339,381] name="label" name[340,345] content[358,373] startTag[339,358] endTag[373,381]
              attributes: Attribute[346,357] name="for" value="query" name[346,349] value[351,356]
              childNodes: Text[358,373] value="Find an article"
            childNodes[2]: Text[381,388] value="\n      "
            childNodes[3]: Element[388,429] name="input" selfClosing name[389,394] content[429,429] startTag[388,429]
              attributes[0]: Attribute[395,405] name="id" value="query" name[395,397] value[399,404]
              attributes[1]: Attribute[406,414] name="name" value="q" name[406,410] value[412,413]
              attributes[2]: Attribute[415,428] name="type" value="search" name[415,419] value[421,427]
            childNodes[4]: Text[429,436] value="\n      "
            childNodes[5]: Element[436,470] name="button" name[437,443] content[458,461] startTag[436,458] endTag[461,470]
              attributes: Attribute[444,457] name="type" value="submit" name[444,448] value[450,456]
              childNodes: Text[458,461] value="Go!"
            childNodes[6]: Text[470,475] value="\n    "
          childNodes[2]: Text[482,485] value="\n  "
        childNodes[4]: Text[494,498] value="\n\n  "
        childNodes[5]: Element[498,515] name="search" name[499,505] content[506,506] startTag[498,506] endTag[506,515]
        childNodes[6]: Text[515,516] value="\n"
      childNodes[2]: Text[525,542] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Document</title>
</head>
<body>
<header>
  <h1><a href="/">My fancy blog</a></h1>
  ...
  <search>
    <form action="search.php">
      <label for="query">Find an article</label>
      <input id="query" name="q" type="search" />
      <button type="submit">Go!</button>
    </form>
  </search>

  <search></search>
</header>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><meta charset=UTF-8><meta http-equiv=X-UA-Compatible content="IE=edge"><meta name=viewport content="width=device-width,initial-scale=1.0"><title>Document</title></head><body>
<header>
  <h1><a href=/>My fancy blog</a></h1>
  ...
  <search>
    <form action=search.php>
      <label for=query>Find an article</label>
      <input id=query name=q type=search>
      <button type=submit>Go!</button>
    </form>
  </search>

  <search></search>
</header>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>
<header>
  <h1><a href="/">My fancy blog</a></h1>
  ...
  <search>
    <form action="search.php">
      <label for="query">Find an article</label>
      <input id="query" name="q" type="search">
      <button type="submit">Go!</button>
    </form>
  </search>

  <SEARCH></SEARCH>
</header>
</body>
</html>

```
