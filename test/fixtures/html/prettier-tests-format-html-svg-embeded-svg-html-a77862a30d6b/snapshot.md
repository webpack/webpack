## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,36] open[36,43|37,42] text[43,46] close[46,54|48,53] text[54,57] close[57,64|59,63] text[64,67] open[67,73|68,72] text[73,74] attr[79,86|88,99|87,88|99,100]" attr[101,106|108,134|107,108|134,135]" open[74,136|75,78] text[136,137] open[137,145|138,144] text[145,309] close[309,318|311,317] text[318,319] open[319,327|320,325] text[327,456] close[456,464|458,463] text[464,465] close[465,471|467,470] text[471,474] close[474,481|476,480] text[481,482] close[482,489|484,488] text[489,490] end=490
```

## parses: tree

```
Document[0,490]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,490] name="html" name[17,21] content[22,490] startTag[16,22]
    childNodes[0]: Element[25,57] name="head" name[26,30] content[31,57] startTag[25,31]
      childNodes[0]: Text[31,36] value="\n    "
      childNodes[1]: Element[36,54] name="title" name[37,42] content[43,46] startTag[36,43] endTag[46,54]
        childNodes: Text[43,46] value="SVG"
      childNodes[2]: Text[54,57] value="\n  "
    childNodes[1]: Text[64,67] value="\n  "
    childNodes[2]: Element[67,490] name="body" name[68,72] content[73,490] startTag[67,73]
      childNodes[0]: Text[73,74] value="\n"
      childNodes[1]: Element[74,471] name="svg" svg name[75,78] content[136,465] startTag[74,136] endTag[465,471]
        attributes[0]: Attribute[79,100] name="viewBox" value="0 0 200 200" name[79,86] value[88,99]
        attributes[1]: Attribute[101,135] name="xmlns" value="http://www.w3.org/2000/svg" name[101,106] value[108,134]
        childNodes[0]: Text[136,137] value="\n"
        childNodes[1]: Element[137,318] name="script" svg name[138,144] content[145,309] startTag[137,145] endTag[309,318]
          childNodes: Text[145,309] value="\ndocument.addEventListener(\n'DOMContentLoaded', () => {\n  const element = document.getElementById('foo')\n   if (element) {\nelement.fillStyle = 'currentColor'\n}\n});\n"
        childNodes[2]: Text[318,319] value="\n"
        childNodes[3]: Element[319,464] name="style" svg name[320,325] content[327,456] startTag[319,327] endTag[456,464]
          childNodes: Text[327,456] value="\n    polygon { fill: black }\n\n    div {\n  color: white;\n      font:18px serif;\n      height: 100%;\n      overflow: auto;\n    }\n  "
        childNodes[4]: Text[464,465] value="\n"
      childNodes[2]: Text[471,490] value="\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
  <head>
    <title>SVG</title>
  </head>
  <body>
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
<script>
document.addEventListener(
'DOMContentLoaded', () => {
  const element = document.getElementById('foo')
   if (element) {
element.fillStyle = 'currentColor'
}
});
</script>
<style>
    polygon { fill: black }

    div {
  color: white;
      font:18px serif;
      height: 100%;
      overflow: auto;
    }
  </style>
</svg>
  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>SVG</title></head><body>
<svg viewBox="0 0 200 200" xmlns=http://www.w3.org/2000/svg>
<script>
document.addEventListener(
'DOMContentLoaded', () => {
  const element = document.getElementById('foo')
   if (element) {
element.fillStyle = 'currentColor'
}
});
</script>
<style>
    polygon { fill: black }

    div {
  color: white;
      font:18px serif;
      height: 100%;
      overflow: auto;
    }
  </style>
</svg>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
  <head>
    <title>SVG</title>
  </head>
  <body>
<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
<script>
document.addEventListener(
'DOMContentLoaded', () => {
  const element = document.getElementById('foo')
   if (element) {
element.fillStyle = 'currentColor'
}
});
</script>
<style >
    polygon { fill: black }

    div {
  color: white;
      font:18px serif;
      height: 100%;
      overflow: auto;
    }
  </style>
</svg>
  </body>
</html>

```
