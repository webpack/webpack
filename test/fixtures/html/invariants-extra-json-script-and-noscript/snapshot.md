## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,36] attr[44,48|50,66|49,50|66,67]" attr[68,70|72,77|71,72|77,78]" open[36,79|37,43] text[79,144] close[144,153|146,152] text[153,156] close[156,163|158,162] text[163,166] open[166,172|167,171] text[172,177] open[177,187|178,186] open[187,190|188,189] text[190,208] close[208,212|210,211] close[212,223|214,222] text[223,228] open[228,236|229,235] text[236,351] close[351,360|353,359] text[360,363] close[363,370|365,369] text[370,371] close[371,378|373,377] text[378,379] end=379
```

## parses: tree

```
Document[0,379]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,379] name="html" name[17,21] content[22,379] startTag[16,22]
    childNodes[0]: Element[25,156] name="head" name[26,30] content[31,156] startTag[25,31]
      childNodes[0]: Text[31,36] value="\n    "
      childNodes[1]: Element[36,153] name="script" name[37,43] content[79,144] startTag[36,79] endTag[144,153]
        attributes[0]: Attribute[44,67] name="type" value="application/json" name[44,48] value[50,66]
        attributes[1]: Attribute[68,78] name="id" value="state" name[68,70] value[72,77]
        childNodes: Text[79,144] value="\n      {\"title\":\"hello\",\"list\":[1,2,3],\"nested\":{\"ok\":true}}\n    "
      childNodes[2]: Text[153,156] value="\n  "
    childNodes[1]: Text[163,166] value="\n  "
    childNodes[2]: Element[166,379] name="body" name[167,171] content[172,379] startTag[166,172]
      childNodes[0]: Text[172,177] value="\n    "
      childNodes[1]: Element[177,223] name="noscript" name[178,186] content[187,212] startTag[177,187] endTag[212,223]
        childNodes: Element[187,212] name="p" name[188,189] content[190,208] startTag[187,190] endTag[208,212]
          childNodes: Text[190,208] value="Enable JavaScript."
      childNodes[2]: Text[223,228] value="\n    "
      childNodes[3]: Element[228,360] name="script" name[229,235] content[236,351] startTag[228,236] endTag[351,360]
        childNodes: Text[236,351] value="\n      const state = JSON.parse(document.getElementById(\"state\").textContent);\n      console.log(state.title);\n    "
      childNodes[4]: Text[360,379] value="\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html><head>
    <script type="application/json" id="state">
      {"title":"hello","list":[1,2,3],"nested":{"ok":true}}
    </script>
  </head>
  <body>
    <noscript><p>Enable JavaScript.</p></noscript>
    <script>
      const state = JSON.parse(document.getElementById("state").textContent);
      console.log(state.title);
    </script>
  

</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><script type=application/json id=state>
      {"title":"hello","list":[1,2,3],"nested":{"ok":true}}
    </script></head><body>
    <noscript><p>Enable JavaScript.</p></noscript>
    <script>
      const state = JSON.parse(document.getElementById("state").textContent);
      console.log(state.title);
    </script>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html>
  <head>
    <script type="application/json" id="state">
      {"title":"hello","list":[1,2,3],"nested":{"ok":true}}
    </script>
  </head>
  <body>
    <noscript><p>Enable JavaScript.</p></noscript>
    <script>
      const state = JSON.parse(document.getElementById("state").textContent);
      console.log(state.title);
    </script>
  </body>
</html>

```
