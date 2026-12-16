## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] attr[22,26|28,30|27,28|30,31]" open[16,32|17,21] text[32,33] open[33,39|34,38] open[39,46|40,45] text[46,47] close[47,55|49,54] close[55,62|57,61] text[62,63] open[63,69|64,68] text[69,70] attr[77,84|86,91|85,86|91,92]" attr[93,101|103,111|102,103|111,112]" open[70,113|71,76] text[113,114] attr[122,127|129,131|128,129|131,132]" open[114,133|115,121] close[133,142|135,141] text[142,143] attr[146,161|163,178|162,163|178,179]" open[143,180|144,145] text[180,217] close[217,221|219,220] text[221,222] attr[225,232|234,239|233,234|239,240]" open[222,241|223,224] text[241,269] close[269,273|271,272] text[273,274] close[274,281|276,280] text[281,282] close[282,289|284,288] text[289,290] end=290
```

## parses: tree

```
Document[0,290]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,290] name="html" name[17,21] content[32,290] startTag[16,32]
    attributes: Attribute[22,31] name="lang" value="en" name[22,26] value[28,30]
    childNodes[0]: Element[33,55] name="head" name[34,38] content[39,55] startTag[33,39]
      childNodes: Element[39,55] name="title" name[40,45] content[46,47] startTag[39,46] endTag[47,55]
        childNodes: Text[46,47] value="t"
    childNodes[1]: Text[62,63] value="\n"
    childNodes[2]: Element[63,290] name="body" name[64,68] content[69,290] startTag[63,69]
      childNodes[0]: Text[69,70] value="\n"
      childNodes[1]: Element[70,113] name="input" selfClosing name[71,76] content[113,113] startTag[70,113]
        attributes[0]: Attribute[77,92] name="checked" value="false" name[77,84] value[86,91]
        attributes[1]: Attribute[93,112] name="disabled" value="disabled" name[93,101] value[103,111]
      childNodes[2]: Text[113,114] value="\n"
      childNodes[3]: Element[114,142] name="script" name[115,121] content[133,133] startTag[114,133] endTag[133,142]
        attributes: Attribute[122,132] name="defer" value="no" name[122,127] value[129,131]
      childNodes[4]: Text[142,143] value="\n"
      childNodes[5]: Element[143,221] name="p" name[144,145] content[180,217] startTag[143,180] endTag[217,221]
        attributes: Attribute[146,179] name="contenteditable" value="contenteditable" name[146,161] value[163,178]
        childNodes: Text[180,217] value="enumerated, so its value is the state"
      childNodes[6]: Text[221,222] value="\n"
      childNodes[7]: Element[222,273] name="p" name[223,224] content[241,269] startTag[222,241] endTag[269,273]
        attributes: Attribute[225,240] name="checked" value="false" name[225,232] value[234,239]
        childNodes: Text[241,269] value="not a boolean attribute here"
      childNodes[8]: Text[273,290] value="\n\n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html lang="en">
<head><title>t</title></head>
<body>
<input checked="false" disabled="disabled" />
<script defer="no"></script>
<p contenteditable="contenteditable">enumerated, so its value is the state</p>
<p checked="false">not a boolean attribute here</p>
</body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><html lang=en><head><title>t</title></head><body>
<input checked=false disabled>
<script defer=no></script>
<p contenteditable=contenteditable>enumerated, so its value is the state</p>
<p checked=false>not a boolean attribute here</p>


</body></html>
```

## prints {"mode":"minify","transforms":{"collapseBooleanAttributes":"all"}}: code

```
<!doctype html><html lang=en><head><title>t</title></head><body>
<input checked disabled>
<script defer></script>
<p contenteditable=contenteditable>enumerated, so its value is the state</p>
<p checked=false>not a boolean attribute here</p>


</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html lang="en">
<head><title>t</title></head>
<body>
<input checked="false" disabled="disabled">
<script defer="no"></script>
<p contenteditable="contenteditable">enumerated, so its value is the state</p>
<p checked="false">not a boolean attribute here</p>
</body>
</html>

```
