## tokenizes: tokens

```
attr[8,13|15,47|14,15|47,48]" open[0,49|1,7] close[49,58|51,57] text[58,59] attr[67,72|74,93|73,74|93,94]" open[59,95|60,66] close[95,104|97,103] text[104,105] attr[113,118|120,120|119,120|120,121]" open[105,122|106,112] close[122,131|124,130] text[131,132] attr[140,145|147,148|146,147|148,149]" open[132,150|133,139] close[150,159|152,158] text[159,160] end=160
```

## parses: tree

```
Document[0,160]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,58] name="iframe" name[1,7] content[49,49] startTag[0,49] endTag[49,58]
        attributes: Attribute[8,48] name="allow" value="camera 'self'; microphone 'self'" name[8,13] value[15,47]
      childNodes[1]: Text[58,59] value="\n"
      childNodes[2]: Element[59,104] name="iframe" name[60,66] content[95,95] startTag[59,95] endTag[95,104]
        attributes: Attribute[67,94] name="allow" value="camera ; microphone" name[67,72] value[74,93]
      childNodes[3]: Text[104,105] value="\n"
      childNodes[4]: Element[105,131] name="iframe" name[106,112] content[122,122] startTag[105,122] endTag[122,131]
        attributes: Attribute[113,121] name="allow" name[113,118] value[120,120]
      childNodes[5]: Text[131,132] value="\n"
      childNodes[6]: Element[132,159] name="iframe" name[133,139] content[150,150] startTag[132,150] endTag[150,159]
        attributes: Attribute[140,149] name="allow" value=";" name[140,145] value[147,148]
      childNodes[7]: Text[159,160] value="\n"
```

## parses: errors

```
warning[0,49]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<iframe allow="camera 'self'; microphone 'self'"></iframe>
<iframe allow="camera; microphone"></iframe>
<iframe allow=""></iframe>
<iframe allow=""></iframe>

```

## prints {"mode":"minify"}: code

```
<iframe allow="camera 'self'; microphone 'self'"></iframe>
<iframe allow="camera ; microphone"></iframe>
<iframe allow></iframe>
<iframe allow=;></iframe>

```

## prints {"mode":"copy"}: code

```
<iframe allow="camera 'self'; microphone 'self'"></iframe>
<iframe allow="camera ; microphone"></iframe>
<iframe allow=""></iframe>
<iframe allow=";"></iframe>

```
