## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,36] open[36,43|37,42] text[43,61] close[61,69|63,68] text[69,74] open[74,82|75,81] text[82,96] close[96,105|98,104] text[105,110] open[110,118|111,117] text[118,176] close[176,185|178,184] text[185,188] close[188,195|190,194] text[195,198] open[198,204|199,203] text[204,209] open[209,213|210,212] text[213,231] close[231,236|233,235] text[236,241] open[241,244|242,243] text[244,269] close[269,273|271,272] text[273,276] close[276,283|278,282] text[283,284] close[284,291|286,290] text[291,292] end=292
```

## parses: tree

```
Document[0,292]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,292] name="html" name[17,21] content[22,292] startTag[16,22]
    childNodes[0]: Element[25,188] name="head" name[26,30] content[31,188] startTag[25,31]
      childNodes[0]: Text[31,36] value="\n    "
      childNodes[1]: Element[36,69] name="title" name[37,42] content[43,61] startTag[36,43] endTag[61,69]
        childNodes: Text[43,61] value="Sample styled page"
      childNodes[2]: Text[69,74] value="\n    "
      childNodes[3]: Element[74,105] name="script" name[75,81] content[82,96] startTag[74,82] endTag[96,105]
        childNodes: Text[82,96] value="alert('test');"
      childNodes[4]: Text[105,110] value="\n    "
      childNodes[5]: Element[110,185] name="script" name[111,117] content[118,176] startTag[110,118] endTag[176,185]
        childNodes: Text[118,176] value="\n      var message = \"Alert!\";\n\n      alert(message);\n    "
      childNodes[6]: Text[185,188] value="\n  "
    childNodes[1]: Text[195,198] value="\n  "
    childNodes[2]: Element[198,292] name="body" name[199,203] content[204,292] startTag[198,204]
      childNodes[0]: Text[204,209] value="\n    "
      childNodes[1]: Element[209,236] name="h1" name[210,212] content[213,231] startTag[209,213] endTag[231,236]
        childNodes: Text[213,231] value="Sample styled page"
      childNodes[2]: Text[236,241] value="\n    "
      childNodes[3]: Element[241,273] name="p" name[242,243] content[244,269] startTag[241,244] endTag[269,273]
        childNodes: Text[244,269] value="This page is just a demo."
      childNodes[4]: Text[273,292] value="\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
  <head>
    <title>Sample styled page</title>
    <script>alert('test');</script>
    <script>
      var message = "Alert!";

      alert(message);
    </script>
  </head>
  <body>
    <h1>Sample styled page</h1>
    <p>This page is just a demo.</p>
  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>Sample styled page</title><script>alert('test');</script><script>
      var message = "Alert!";

      alert(message);
    </script></head><body>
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
    <script>alert('test');</script>
    <script>
      var message = "Alert!";

      alert(message);
    </script>
  </head>
  <body>
    <h1>Sample styled page</h1>
    <p>This page is just a demo.</p>
  </body>
</html>

```
