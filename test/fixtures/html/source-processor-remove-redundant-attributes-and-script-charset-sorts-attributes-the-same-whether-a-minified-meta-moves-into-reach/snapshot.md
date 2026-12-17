## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[29,34|-1,-1] attr[35,42|44,49|43,44|49,50]" attr[51,54|56,60|55,56|60,61]" open[21,62|22,28] close[62,71|64,70] attr[79,82|84,88|83,84|88,89]" attr[90,97|99,104|98,99|104,105]" attr[106,111|-1,-1] open[71,112|72,78] close[112,121|114,120] attr[127,130|132,133|131,132|133,134]" attr[135,139|141,142|140,141|142,143]" attr[144,151|153,158|152,153|158,159]" open[121,160|122,126] comment[160,1267|164,1264|160,164]<!-- attr[1273,1280|1282,1287|1281,1282|1287,1288]" open[1267,1289|1268,1272] open[1289,1296|1290,1295] text[1296,1297] close[1297,1305|1299,1304] close[1305,1312|1307,1311] open[1312,1318|1313,1317] attr[1326,1333|1335,1340|1334,1335|1340,1341]" attr[1342,1345|1347,1351|1346,1347|1351,1352]" attr[1353,1358|-1,-1] open[1318,1359|1319,1325] close[1359,1368|1361,1367] attr[1371,1376|1378,1379|1377,1378|1379,1380]" attr[1381,1383|1385,1386|1384,1385|1386,1387]" open[1368,1388|1369,1370] text[1388,1389] end=1389
```

## parses: tree

```
Document[0,1389]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,1305] name="head" name[16,20] content[21,1305] startTag[15,21]
      childNodes[0]: Element[21,71] name="script" name[22,28] content[62,62] startTag[21,62] endTag[62,71]
        attributes[0]: Attribute[29,34] name="async" name[29,34]
        attributes[1]: Attribute[35,50] name="charset" value="utf-8" name[35,42] value[44,49]
        attributes[2]: Attribute[51,61] name="src" value="a.js" name[51,54] value[56,60]
      childNodes[1]: Element[71,121] name="script" name[72,78] content[112,112] startTag[71,112] endTag[112,121]
        attributes[0]: Attribute[79,89] name="src" value="b.js" name[79,82] value[84,88]
        attributes[1]: Attribute[90,105] name="charset" value="utf-8" name[90,97] value[99,104]
        attributes[2]: Attribute[106,111] name="defer" name[106,111]
      childNodes[2]: Element[121,160] name="link" selfClosing name[122,126] content[160,160] startTag[121,160]
        attributes[0]: Attribute[127,134] name="rel" value="a" name[127,130] value[132,133]
        attributes[1]: Attribute[135,143] name="href" value="b" name[135,139] value[141,142]
        attributes[2]: Attribute[144,159] name="charset" value="utf-8" name[144,151] value[153,158]
      childNodes[3]: Comment[160,1267] value="xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
      childNodes[4]: Element[1267,1289] name="meta" selfClosing name[1268,1272] content[1289,1289] startTag[1267,1289]
        attributes: Attribute[1273,1288] name="charset" value="utf-8" name[1273,1280] value[1282,1287]
      childNodes[5]: Element[1289,1305] name="title" name[1290,1295] content[1296,1297] startTag[1289,1296] endTag[1297,1305]
        childNodes: Text[1296,1297] value="t"
    childNodes[1]: Element[1312,1389] name="body" name[1313,1317] content[1318,1389] startTag[1312,1318]
      childNodes[0]: Element[1318,1368] name="script" name[1319,1325] content[1359,1359] startTag[1318,1359] endTag[1359,1368]
        attributes[0]: Attribute[1326,1341] name="charset" value="utf-8" name[1326,1333] value[1335,1340]
        attributes[1]: Attribute[1342,1352] name="src" value="c.js" name[1342,1345] value[1347,1351]
        attributes[2]: Attribute[1353,1358] name="async" name[1353,1358]
      childNodes[1]: Element[1368,1389] name="p" name[1369,1370] content[1388,1389] startTag[1368,1388]
        attributes[0]: Attribute[1371,1380] name="class" value="a" name[1371,1376] value[1378,1379]
        attributes[1]: Attribute[1381,1387] name="id" value="b" name[1381,1383] value[1385,1386]
        childNodes: Text[1388,1389] value="p"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><script async charset="utf-8" src="a.js"></script
  ><script src="b.js" charset="utf-8" defer></script
  ><link
    rel="a"
    href="b"
    charset="utf-8"
  /><!--xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--><meta
    charset="utf-8"
  /><title>t</title></head
><body
  ><script charset="utf-8" src="c.js" async></script
  ><p class="a" id="b">p</p></body
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><script async charset=utf-8 src=a.js></script><script src=b.js charset=utf-8 defer></script><link rel=a href=b charset=utf-8><meta charset=utf-8><title>t</title></head><body><script charset=utf-8 src=c.js async></script><p class=a id=b>p</body>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart","sortAttributes":true}: code

```
<!doctype html><head><script src=a.js async></script><script src=b.js defer></script><link charset=utf-8 href=b rel=a><meta charset=utf-8><title>t</title></head><body><script src=c.js async></script><p class=a id=b>p</body>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><script async charset="utf-8" src="a.js"></script><script src="b.js" charset="utf-8" defer></script><link rel="a" href="b" charset="utf-8"><!--xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx--><meta charset="utf-8"><title>t</title></head><body><script charset="utf-8" src="c.js" async></script><p class="a" id="b">p
```
