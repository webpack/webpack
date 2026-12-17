## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,37] open[37,43|38,42] text[43,48] close[48,55|50,54] text[55,60] open[60,66|61,65] text[66,75] open[75,83|76,82] text[83,268] close[268,277|270,276] text[277,282] close[282,289|284,288] text[289,290] close[290,297|292,296] text[297,298] end=298
```

## parses: tree

```
Document[0,298]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,298] name="html" name[17,21] content[32,298] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[37,48] name="head" name[38,42] content[43,48] startTag[37,43]
      childNodes: Text[43,48] value="\n    "
    childNodes[1]: Text[55,60] value="\n    "
    childNodes[2]: Element[60,298] name="body" name[61,65] content[66,298] startTag[60,66]
      childNodes[0]: Text[66,75] value="\n        "
      childNodes[1]: Element[75,277] name="script" name[76,82] content[83,268] startTag[75,83] endTag[268,277]
        childNodes: Text[83,268] value="\n            function foo() {\n                return `\n                    <div>\n                        <p>Text</p>\n                    </div>\n                `;\n            }\n        "
      childNodes[2]: Text[277,298] value="\n    \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
    <head>
    </head>
    <body>
        <script>
            function foo() {
                return `
                    <div>
                        <p>Text</p>
                    </div>
                `;
            }
        </script>
    </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head></head><body>
        <script>
            function foo() {
                return `
                    <div>
                        <p>Text</p>
                    </div>
                `;
            }
        </script>
    

</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
    <head>
    </head>
    <body>
        <script>
            function foo() {
                return `
                    <div>
                        <p>Text</p>
                    </div>
                `;
            }
        </script>
    </body>
</html>

```
