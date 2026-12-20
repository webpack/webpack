## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? text[21,22] doctype[22,107|32,35|-1,-1|-1,-1|37,105] text[107,108] attr[113,118|120,124|119,120|124,125]" attr[126,133|135,142|134,135|142,143]" open[108,144|109,112] text[144,147] attr[153,154|156,157|155,156|157,158]" attr[159,160|162,163|161,162|163,164]" open[147,165|148,152] text[165,172] close[172,179|174,178] text[179,180] close[180,186|182,185] text[186,187] end=187
```

## parses: tree

```
Document[0,187]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Doctype[22,107] name="svg"
  childNodes[2]: Element[108,186] name="svg" name[109,112] content[144,180] startTag[108,144] endTag[180,186]
    attributes[0]: Attribute[113,125] name="xmlns" value="http://www.w3.org/2000/svg" name[113,118] value[120,124]
    attributes[1]: Attribute[126,143] name="viewBox" value="0 0 8 8" name[126,133] value[135,142]
    childNodes[0]: Text[144,147] value="\n  "
    childNodes[1]: Element[147,179] name="text" name[148,152] content[165,172] startTag[147,165] endTag[172,179]
      attributes[0]: Attribute[153,158] name="x" value="1" name[153,154] value[156,157]
      attributes[1]: Attribute[159,164] name="y" value="6" name[159,160] value[162,163]
      childNodes: Text[165,172] value="ok"
    childNodes[2]: Text[179,180] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><!DOCTYPE svg [
  <!ENTITY ns "http://www.w3.org/2000/svg">
  <!ENTITY label "ok">
]><svg xmlns="&ns;" viewBox="0 0 8 8">
  <text x="1" y="6">&label;</text>
</svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg [
  <!ENTITY ns "http://www.w3.org/2000/svg">
  <!ENTITY label "ok">
]><svg xmlns="&ns;" viewBox="0 0 8 8">
  <text x="1" y="6">ok</text>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0"?>
<!DOCTYPE svg [
  <!ENTITY ns "http://www.w3.org/2000/svg">
  <!ENTITY label "ok">
]>
<svg xmlns="&ns;" viewBox="0 0 8 8">
  <text x="1" y="6">&label;</text>
</svg>

```
