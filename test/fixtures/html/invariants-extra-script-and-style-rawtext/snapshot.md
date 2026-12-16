## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,36] open[36,43|37,42] text[43,116] close[116,124|118,123] text[124,127] close[127,134|129,133] text[134,137] open[137,143|138,142] text[143,148] open[148,156|149,155] text[156,231] close[231,240|233,239] text[240,243] close[243,250|245,249] text[250,251] close[251,258|253,257] text[258,259] end=259
```

## parses: tree

```
Document[0,259]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,259] name="html" name[17,21] content[22,259] startTag[16,22]
    childNodes[0]: Element[25,127] name="head" name[26,30] content[31,127] startTag[25,31]
      childNodes[0]: Text[31,36] value="\n    "
      childNodes[1]: Element[36,124] name="style" name[37,42] content[43,116] startTag[36,43] endTag[116,124]
        childNodes: Text[43,116] value="\n      .x::before {\n        content: \"<\\/style> stays text\";\n      }\n    "
      childNodes[2]: Text[124,127] value="\n  "
    childNodes[1]: Text[134,137] value="\n  "
    childNodes[2]: Element[137,259] name="body" name[138,142] content[143,259] startTag[137,143]
      childNodes[0]: Text[143,148] value="\n    "
      childNodes[1]: Element[148,240] name="script" name[149,155] content[156,231] startTag[148,156] endTag[231,240]
        childNodes: Text[156,231] value="\n      const s = \"<\\/script> stays text\";\n      console.log(s.length);\n    "
      childNodes[2]: Text[240,259] value="\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
  <head>
    <style>
      .x::before {
        content: "<\/style> stays text";
      }
    </style>
  </head>
  <body>
    <script>
      const s = "<\/script> stays text";
      console.log(s.length);
    </script>
  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><style>
      .x::before {
        content: "<\/style> stays text";
      }
    </style></head><body>
    <script>
      const s = "<\/script> stays text";
      console.log(s.length);
    </script>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html>
  <head>
    <style>
      .x::before {
        content: "<\/style> stays text";
      }
    </style>
  </head>
  <body>
    <script>
      const s = "<\/script> stays text";
      console.log(s.length);
    </script>
  </body>
</html>

```
