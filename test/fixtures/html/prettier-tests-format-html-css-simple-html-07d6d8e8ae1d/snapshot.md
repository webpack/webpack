## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,36] open[36,43|37,42] text[43,61] close[61,69|63,68] text[69,74] open[74,81|75,80] text[81,98] close[98,106|100,105] text[106,111] open[111,118|112,117] text[118,171] close[171,179|173,178] text[179,182] close[182,189|184,188] text[189,192] open[192,198|193,197] text[198,203] open[203,207|204,206] text[207,225] close[225,230|227,229] text[230,235] open[235,238|236,237] text[238,263] close[263,267|265,266] text[267,270] close[270,277|272,276] text[277,278] close[278,285|280,284] text[285,286] end=286
```

## parses: tree

```
Document[0,286]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,286] name="html" name[17,21] content[22,286] startTag[16,22]
    childNodes[0]: Element[25,182] name="head" name[26,30] content[31,182] startTag[25,31]
      childNodes[0]: Text[31,36] value="\n    "
      childNodes[1]: Element[36,69] name="title" name[37,42] content[43,61] startTag[36,43] endTag[61,69]
        childNodes: Text[43,61] value="Sample styled page"
      childNodes[2]: Text[69,74] value="\n    "
      childNodes[3]: Element[74,106] name="style" name[75,80] content[81,98] startTag[74,81] endTag[98,106]
        childNodes: Text[81,98] value="a { color: red; }"
      childNodes[4]: Text[106,111] value="\n    "
      childNodes[5]: Element[111,179] name="style" name[112,117] content[118,171] startTag[111,118] endTag[171,179]
        childNodes: Text[118,171] value="\n      body { background: navy; color: yellow; }\n    "
      childNodes[6]: Text[179,182] value="\n  "
    childNodes[1]: Text[189,192] value="\n  "
    childNodes[2]: Element[192,286] name="body" name[193,197] content[198,286] startTag[192,198]
      childNodes[0]: Text[198,203] value="\n    "
      childNodes[1]: Element[203,230] name="h1" name[204,206] content[207,225] startTag[203,207] endTag[225,230]
        childNodes: Text[207,225] value="Sample styled page"
      childNodes[2]: Text[230,235] value="\n    "
      childNodes[3]: Element[235,267] name="p" name[236,237] content[238,263] startTag[235,238] endTag[263,267]
        childNodes: Text[238,263] value="This page is just a demo."
      childNodes[4]: Text[267,286] value="\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
  <head>
    <title>Sample styled page</title>
    <style>a { color: red; }</style>
    <style>
      body { background: navy; color: yellow; }
    </style>
  </head>
  <body>
    <h1>Sample styled page</h1>
    <p>This page is just a demo.</p>
  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>Sample styled page</title><style>a { color: red; }</style><style>
      body { background: navy; color: yellow; }
    </style></head><body>
    <h1>Sample styled page</h1>
    <p>This page is just a demo.</p>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
  <head>
    <title>Sample styled page</title>
    <style>a { color: red; }</style>
    <style>
      body { background: navy; color: yellow; }
    </style>
  </head>
  <body>
    <h1>Sample styled page</h1>
    <p>This page is just a demo.</p>
  </body>
</html>

```
