## tokenizes: tokens

```
attr[5,12|14,25|13,14|25,26]" attr[27,32|34,60|33,34|60,61]" open[0,62|1,4] text[62,63] open[63,71|64,70] text[71,235] close[235,244|237,243] text[244,245] open[245,253|246,251] text[253,382] close[382,390|384,389] text[390,391] close[391,397|393,396] text[397,398] end=398
```

## parses: tree

```
Document[0,398]
  childNodes: Element[0,397] name="svg" name[1,4] content[62,391] startTag[0,62] endTag[391,397]
    attributes[0]: Attribute[5,26] name="viewBox" value="0 0 200 200" name[5,12] value[14,25]
    attributes[1]: Attribute[27,61] name="xmlns" value="http://www.w3.org/2000/svg" name[27,32] value[34,60]
    childNodes[0]: Text[62,63] value="\n"
    childNodes[1]: Element[63,244] name="script" name[64,70] content[71,235] startTag[63,71] endTag[235,244]
      childNodes: Text[71,235] value="\ndocument.addEventListener(\n'DOMContentLoaded', () => {\n  const element = document.getElementById('foo')\n   if (element) {\nelement.fillStyle = 'currentColor'\n}\n});\n"
    childNodes[2]: Text[244,245] value="\n"
    childNodes[3]: Element[245,390] name="style" name[246,251] content[253,382] startTag[245,253] endTag[382,390]
      childNodes: Text[253,382] value="\n    polygon { fill: black }\n\n    div {\n  color: white;\n      font:18px serif;\n      height: 100%;\n      overflow: auto;\n    }\n  "
    childNodes[4]: Text[390,391] value="\n"
```

## prints {"mode":"beautify"}: code

```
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
```

## prints {"mode":"minify"}: code

```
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
```

## prints {"mode":"copy"}: code

```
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

```
