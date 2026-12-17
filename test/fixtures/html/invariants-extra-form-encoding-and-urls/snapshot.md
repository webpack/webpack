## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,25] open[25,31|26,30] text[31,36] attr[42,48|50,77|49,50|77,78]" attr[79,85|87,90|86,87|90,91]" attr[92,106|108,113|107,108|113,114]" open[36,115|37,41] text[115,122] attr[129,133|135,136|134,135|136,137]" attr[138,143|145,156|144,145|156,157]" open[122,160|123,128|158,159]/ text[160,167] attr[174,178|180,186|179,180|186,187]" attr[188,192|194,198|193,194|198,199]" attr[200,205|207,222|206,207|222,223]' open[167,226|168,173|224,225]/ text[226,233] attr[241,245|247,253|246,247|253,254]" open[233,255|234,240] text[255,257] close[257,266|259,265] text[266,271] close[271,278|273,277] text[278,281] close[281,288|283,287] text[288,289] close[289,296|291,295] text[296,297] end=297
```

## parses: tree

```
Document[0,297]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,297] name="html" name[17,21] content[22,297] startTag[16,22]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[25,297] name="body" name[26,30] content[31,297] startTag[25,31]
      childNodes[0]: Text[31,36] value="\n    "
      childNodes[1]: Element[36,115] name="form" name[37,41] content[115,115] startTag[36,115]
        attributes[0]: Attribute[42,78] name="action" value="/search?q=a%2Bb&lang=en" name[42,48] value[50,77]
        attributes[1]: Attribute[79,91] name="method" value="get" name[79,85] value[87,90]
        attributes[2]: Attribute[92,114] name="accept-charset" value="utf-8" name[92,106] value[108,113]
        childNodes[0]: Text[115,122] value="\n      "
        childNodes[1]: Element[122,160] name="input" selfClosing name[123,128] content[160,160] startTag[122,160]
          attributes[0]: Attribute[129,137] name="name" value="q" name[129,133] value[135,136]
          attributes[1]: Attribute[138,157] name="value" value="a+b & c" name[138,143] value[145,156]
        childNodes[2]: Text[160,167] value="\n      "
        childNodes[3]: Element[167,226] name="input" selfClosing name[168,173] content[226,226] startTag[167,226]
          attributes[0]: Attribute[174,187] name="type" value="hidden" name[174,178] value[180,186]
          attributes[1]: Attribute[188,199] name="name" value="meta" name[188,192] value[194,198]
          attributes[2]: Attribute[200,223] name="value" value="{\"a\":1,\"b\":\"x\"}" name[200,205] value[207,222]
        childNodes[4]: Text[226,233] value="\n      "
        childNodes[5]: Element[233,266] name="button" name[234,240] content[255,257] startTag[233,255] endTag[257,266]
          attributes: Attribute[241,254] name="type" value="submit" name[241,245] value[247,253]
          childNodes: Text[255,257] value="Go"
        childNodes[6]: Text[266,271] value="\n    "
      childNodes[2]: Text[278,297] value="\n  \n\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html>
  <body>
    <form
      action="/search?q=a%2Bb&amp;lang=en"
      method="get"
      accept-charset="utf-8"
    >
      <input name="q" value="a+b &amp; c" />
      <input type="hidden" name="meta" value='{"a":1,"b":"x"}' />
      <button type="submit">Go</button>
    </form>
  </body>
</html>

```

## prints {"mode":"minify"}: code

```
<!doctype html><body>
    <form action="/search?q=a%2Bb&lang=en" method=get accept-charset=utf-8>
      <input name=q value="a+b & c">
      <input type=hidden name=meta value='{"a":1,"b":"x"}'>
      <button type=submit>Go</button>
    </form>
  

</body></html>
```

## prints {"mode":"copy"}: code

```
<!doctype html>
<html>
  <body>
    <form action="/search?q=a%2Bb&amp;lang=en" method="get" accept-charset="utf-8">
      <input name="q" value="a+b &amp; c" />
      <input type="hidden" name="meta" value='{"a":1,"b":"x"}' />
      <button type="submit">Go</button>
    </form>
  </body>
</html>

```
