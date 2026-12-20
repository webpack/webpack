## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] text[39,42] attr[48,55|57,62|56,57|62,63]" open[42,64|43,47] text[64,67] attr[73,77|79,87|78,79|87,88]" attr[89,96|98,135|97,98|135,136]" open[67,137|68,72] text[137,140] open[140,147|141,146] text[147,155] close[155,163|157,162] text[163,164] close[164,171|166,170] text[171,172] open[172,178|173,177] text[178,181] attr[188,192|194,201|193,194|201,202]" open[181,203|182,187] text[203,247] close[247,255|249,254] text[255,257] attr[265,269|271,278|270,271|278,279]" open[257,280|258,264] text[280,323] close[323,332|325,331] text[332,334] attr[342,346|348,355|347,348|355,356]" open[334,357|335,341] text[357,400] close[400,409|402,408] text[409,411] attr[419,423|425,432|424,425|432,433]" attr[434,438|440,447|439,440|447,448]" open[411,449|412,418] text[449,492] close[492,501|494,500] text[501,502] close[502,509|504,508] text[509,510] close[510,517|512,516] text[517,518] end=518
```

## parses: tree

```
Document[0,518]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,518] name="html" name[17,21] content[32,518] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,164] name="head" name[34,38] content[39,164] startTag[33,39]
      childNodes[0]: Text[39,42] value="\n  "
      childNodes[1]: Element[42,64] name="meta" selfClosing name[43,47] content[64,64] startTag[42,64]
        attributes: Attribute[48,63] name="charset" value="UTF-8" name[48,55] value[57,62]
      childNodes[2]: Text[64,67] value="\n  "
      childNodes[3]: Element[67,137] name="meta" selfClosing name[68,72] content[137,137] startTag[67,137]
        attributes[0]: Attribute[73,88] name="name" value="viewport" name[73,77] value[79,87]
        attributes[1]: Attribute[89,136] name="content" value="width=device-width, initial-scale=1.0" name[89,96] value[98,135]
      childNodes[4]: Text[137,140] value="\n  "
      childNodes[5]: Element[140,163] name="title" name[141,146] content[147,155] startTag[140,147] endTag[155,163]
        childNodes: Text[147,155] value="Document"
      childNodes[6]: Text[163,164] value="\n"
    childNodes[1]: Text[171,172] value="\n"
    childNodes[2]: Element[172,518] name="body" name[173,177] content[178,518] startTag[172,178]
      childNodes[0]: Text[178,181] value="\n  "
      childNodes[1]: Element[181,255] name="style" name[182,187] content[203,247] startTag[181,203] endTag[247,255]
        attributes: Attribute[188,202] name="lang" value="unknown" name[188,192] value[194,201]
        childNodes: Text[203,247] value="\n.prettier {\ncontent:\n\"awesome\"\n          }\n"
      childNodes[2]: Text[255,257] value="\n\n"
      childNodes[3]: Element[257,332] name="script" name[258,264] content[280,323] startTag[257,280] endTag[323,332]
        attributes: Attribute[265,279] name="lang" value="unknown" name[265,269] value[271,278]
        childNodes: Text[280,323] value="\nprettier.is\n                  .awesome(\n)\n"
      childNodes[4]: Text[332,334] value="\n\n"
      childNodes[5]: Element[334,409] name="script" name[335,341] content[357,400] startTag[334,357] endTag[400,409]
        attributes: Attribute[342,356] name="type" value="unknown" name[342,346] value[348,355]
        childNodes: Text[357,400] value="\nprettier.is\n                  .awesome(\n)\n"
      childNodes[6]: Text[409,411] value="\n\n"
      childNodes[7]: Element[411,501] name="script" name[412,418] content[449,492] startTag[411,449] endTag[492,501]
        attributes[0]: Attribute[419,433] name="type" value="unknown" name[419,423] value[425,432]
        attributes[1]: Attribute[434,448] name="lang" value="unknown" name[434,438] value[440,447]
        childNodes: Text[449,492] value="\nprettier.is\n                  .awesome(\n)\n"
      childNodes[8]: Text[501,518] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Document</title>
</head>
<body>
  <style lang="unknown">
.prettier {
content:
"awesome"
          }
</style>

<script lang="unknown">
prettier.is
                  .awesome(
)
</script>

<script type="unknown">
prettier.is
                  .awesome(
)
</script>

<script type="unknown" lang="unknown">
prettier.is
                  .awesome(
)
</script>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><meta charset=UTF-8><meta name=viewport content="width=device-width,initial-scale=1.0"><title>Document</title></head><body>
  <style lang=unknown>
.prettier {
content:
"awesome"
          }
</style>

<script lang=unknown>
prettier.is
                  .awesome(
)
</script>

<script type=unknown>
prettier.is
                  .awesome(
)
</script>

<script type=unknown lang=unknown>
prettier.is
                  .awesome(
)
</script>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
</head>
<body>
  <style lang="unknown">
.prettier {
content:
"awesome"
          }
</style>

<script lang="unknown">
prettier.is
                  .awesome(
)
</script>

<script type="unknown">
prettier.is
                  .awesome(
)
</script>

<script type="unknown" lang="unknown">
prettier.is
                  .awesome(
)
</script>
</body>
</html>

```
