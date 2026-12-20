## tokenizes: tokens

```
attr[5,7|9,13|8,9|13,14]" attr[15,20|22,48|21,22|48,49]" attr[50,57|59,76|58,59|76,77]" open[0,78|1,4] text[78,83] open[83,89|84,88] text[89,98] open[98,105|99,104] text[105,1290] close[1290,1298|1292,1297] text[1298,1303] close[1303,1310|1305,1309] text[1310,1315] attr[1321,1326|1328,1331|1327,1328|1331,1332]" attr[1333,1339|1341,1344|1340,1341|1344,1345]" attr[1346,1351|1353,1357|1352,1353|1357,1358]" open[1315,1360|1316,1320|1358,1359]/ text[1360,1361] close[1361,1367|1363,1366] text[1367,1368] end=1368
```

## parses: tree

```
Document[0,1368]
  childNodes: Element[0,1367] name="svg" name[1,4] content[78,1361] startTag[0,78] endTag[1361,1367]
    attributes[0]: Attribute[5,14] name="id" value="test" name[5,7] value[9,13]
    attributes[1]: Attribute[15,49] name="xmlns" value="http://www.w3.org/2000/svg" name[15,20] value[22,48]
    attributes[2]: Attribute[50,77] name="viewBox" value="0 0 81.285 81.285" name[50,57] value[59,76]
    childNodes[0]: Text[78,83] value="\n    "
    childNodes[1]: Element[83,1310] name="defs" name[84,88] content[89,1303] startTag[83,89] endTag[1303,1310]
      childNodes[0]: Text[89,98] value="\n        "
      childNodes[1]: Element[98,1298] name="style" name[99,104] content[105,1290] startTag[98,105] endTag[1290,1298]
        childNodes: Text[105,1290] value="\n\n            /* Simple Atrules */\n            @charset 'UTF-8';\n\n            @namespace svg url(http://www.w3.org/2000/svg);\n\n            @import url('https://fonts.googleapis.com/css?family=Roboto');\n\n            /* Atrules with block */\n            @font-face {\n                font-family: SomeFont;\n                src: local(\"Some Font\"), local(\"SomeFont\"), url(SomeFont.ttf);\n                font-weight: bold;\n            }\n\n            @viewport {\n                    zoom: 0.8;\n                min-zoom: 0.4;\n                max-zoom: 0.9;\n            }\n\n            @keyframes identifier {\n                  0% { top:  0; }\n                 50% { top: 30px; left: 20px; }\n                 50% { top: 10px; }\n                100% { top:  0; }\n            }\n\n\n            /* Nested rules */\n            @page :first {\n                margin: 1in;\n            }\n\n            @supports (display: flex) {\n                .module { display: flex; }\n            }\n\n            @document url('http://example.com/test.html') {\n                rect {\n                    stroke: red;\n                }\n            }\n\n\n            .blue {\n                fill: blue;\n            }\n    "
      childNodes[2]: Text[1298,1303] value="\n    "
    childNodes[2]: Text[1310,1315] value="\n    "
    childNodes[3]: Element[1315,1360] name="rect" selfClosing name[1316,1320] content[1360,1360] startTag[1315,1360]
      attributes[0]: Attribute[1321,1332] name="width" value="100" name[1321,1326] value[1328,1331]
      attributes[1]: Attribute[1333,1345] name="height" value="100" name[1333,1339] value[1341,1344]
      attributes[2]: Attribute[1346,1358] name="class" value="blue" name[1346,1351] value[1353,1357]
    childNodes[4]: Text[1360,1361] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 81.285 81.285">
    <defs>
        <style>

            /* Simple Atrules */
            @charset 'UTF-8';

            @namespace svg url(http://www.w3.org/2000/svg);

            @import url('https://fonts.googleapis.com/css?family=Roboto');

            /* Atrules with block */
            @font-face {
                font-family: SomeFont;
                src: local("Some Font"), local("SomeFont"), url(SomeFont.ttf);
                font-weight: bold;
            }

            @viewport {
                    zoom: 0.8;
                min-zoom: 0.4;
                max-zoom: 0.9;
            }

            @keyframes identifier {
                  0% { top:  0; }
                 50% { top: 30px; left: 20px; }
                 50% { top: 10px; }
                100% { top:  0; }
            }


            /* Nested rules */
            @page :first {
                margin: 1in;
            }

            @supports (display: flex) {
                .module { display: flex; }
            }

            @document url('http://example.com/test.html') {
                rect {
                    stroke: red;
                }
            }


            .blue {
                fill: blue;
            }
    </style>
    </defs>
    <rect width="100" height="100" class="blue"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"renderEmbeddedSource":"builtin"}: code

```
<svg id="test" viewBox="0 0 81.285 81.285" xmlns="http://www.w3.org/2000/svg">
    <defs>
        <style>@namespace svg url(http://www.w3.org/2000/svg);@import url(https://fonts.googleapis.com/css?family=Roboto);@font-face{font-family:SomeFont;src:local("Some Font"),local("SomeFont"),url(SomeFont.ttf);font-weight:700}@viewport{zoom:.8;min-zoom:.4;max-zoom:.9}@keyframes identifier{0%{top:0}50%{left:20px;top:10px}to{top:0}}@page :first{margin:1in}@supports(display:flex){.module{display:flex}}@document url(http://example.com/test.html){rect{stroke:red}}.blue{fill:blue}</style>
    </defs>
    <rect class="blue" height="100" width="100"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<svg id="test" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 81.285 81.285">
    <defs>
        <style>

            /* Simple Atrules */
            @charset 'UTF-8';

            @namespace svg url(http://www.w3.org/2000/svg);

            @import url('https://fonts.googleapis.com/css?family=Roboto');

            /* Atrules with block */
            @font-face {
                font-family: SomeFont;
                src: local("Some Font"), local("SomeFont"), url(SomeFont.ttf);
                font-weight: bold;
            }

            @viewport {
                    zoom: 0.8;
                min-zoom: 0.4;
                max-zoom: 0.9;
            }

            @keyframes identifier {
                  0% { top:  0; }
                 50% { top: 30px; left: 20px; }
                 50% { top: 10px; }
                100% { top:  0; }
            }


            /* Nested rules */
            @page :first {
                margin: 1in;
            }

            @supports (display: flex) {
                .module { display: flex; }
            }

            @document url('http://example.com/test.html') {
                rect {
                    stroke: red;
                }
            }


            .blue {
                fill: blue;
            }
    </style>
    </defs>
    <rect width="100" height="100" class="blue"/>
</svg>

```
