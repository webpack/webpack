## tokenizes: tokens

```
attr[3,5|6,7] attr[8,13|15,18|14,15|18,19]" attr[20,25|26,27] attr[28,33|35,46|34,35|46,47]" attr[48,55|57,64|56,57|64,65]" attr[66,70|71,73] open[0,74|1,2] text[74,75] close[75,79|77,78] attr[82,86|87,89] attr[90,95|96,97] attr[98,100|101,102] attr[103,108|110,119|109,110|119,120]" open[79,121|80,81] text[121,122] close[122,126|124,125] end=126
```

## parses: tree

```
Document[0,126]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,79] name="p" name[1,2] content[74,75] startTag[0,74] endTag[75,79]
        attributes[0]: Attribute[3,7] name="id" value="a" name[3,5] value[6,7]
        attributes[1]: Attribute[8,19] name="class" value="b a" name[8,13] value[15,18]
        attributes[2]: Attribute[20,27] name="title" value="t" name[20,25] value[26,27]
        attributes[3]: Attribute[28,47] name="style" value="color : red" name[28,33] value[35,46]
        attributes[4]: Attribute[48,65] name="onclick" value="go( 1 )" name[48,55] value[57,64]
        attributes[5]: Attribute[66,73] name="lang" value="en" name[66,70] value[71,73]
        childNodes: Text[74,75] value="x"
      childNodes[1]: Element[79,126] name="p" name[80,81] content[121,122] startTag[79,121] endTag[122,126]
        attributes[0]: Attribute[82,89] name="lang" value="en" name[82,86] value[87,89]
        attributes[1]: Attribute[90,97] name="title" value="t" name[90,95] value[96,97]
        attributes[2]: Attribute[98,102] name="id" value="c" name[98,100] value[101,102]
        attributes[3]: Attribute[103,120] name="style" value="top : 0px" name[103,108] value[110,119]
        childNodes: Text[121,122] value="y"
```

## parses: errors

```
warning[0,74]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p id="a" class="b a" title="t" style="color : red" onclick="go( 1 )" lang="en"
  >x</p
><p lang="en" title="t" id="c" style="top : 0px">y</p>
```

## prints {"mode":"minify"}: code

```
<p id=a class="b a" title=t style="color : red" onclick="go( 1 )" lang=en>x<p lang=en title=t id=c style="top : 0px">y
```

## prints {"mode":"copy"}: code

```
<p id=a class="b a" title=t style="color : red" onclick="go( 1 )" lang=en>x</p><p lang=en title=t id=c style="top : 0px">y</p>
```
