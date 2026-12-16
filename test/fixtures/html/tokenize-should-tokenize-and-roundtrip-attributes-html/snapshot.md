## tokenizes: tokens

```
attr[5,10|12,18|11,12|18,19]" attr[20,22|24,30|23,24|30,31]' attr[32,40|41,49] open[0,50|1,4] close[50,56|52,55] text[56,57] attr[60,64|66,97|65,66|97,98]" open[57,99|58,59] text[99,103] close[103,107|105,106] text[107,108] attr[115,120|122,122|121,122|122,123]" open[108,124|109,114] text[124,125] attr[130,140|142,142|141,142|142,143]' open[125,144|126,129] close[144,150|146,149] text[150,151] end=151
```

## parses: tree

```
Document[0,151]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,56] name="div" name[1,4] content[50,50] startTag[0,50] endTag[50,56]
        attributes[0]: Attribute[5,19] name="class" value="double" name[5,10] value[12,18]
        attributes[1]: Attribute[20,31] name="id" value="single" name[20,22] value[24,30]
        attributes[2]: Attribute[32,49] name="data-raw" value="unquoted" name[32,40] value[41,49]
      childNodes[1]: Text[56,57] value="\n"
      childNodes[2]: Element[57,107] name="a" name[58,59] content[99,103] startTag[57,99] endTag[103,107]
        attributes: Attribute[60,98] name="href" value="https://example.com?a=1&b=2" name[60,64] value[66,97]
        childNodes: Text[99,103] value="Link"
      childNodes[3]: Text[107,108] value="\n"
      childNodes[4]: Element[108,124] name="input" selfClosing name[109,114] content[124,124] startTag[108,124]
        attributes: Attribute[115,123] name="value" name[115,120] value[122,122]
      childNodes[5]: Text[124,125] value="\n"
      childNodes[6]: Element[125,150] name="div" name[126,129] content[144,144] startTag[125,144] endTag[144,150]
        attributes: Attribute[130,143] name="data-empty" name[130,140] value[142,142]
      childNodes[7]: Text[150,151] value="\n"
```

## parses: errors

```
warning[0,50]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="double" id="single" data-raw="unquoted"></div>
<a href="https://example.com?a=1&amp;b=2">Link</a>
<input value="" />
<div data-empty=""></div>

```

## prints {"mode":"minify"}: code

```
<div class=double id=single data-raw=unquoted></div>
<a href="https://example.com?a=1&b=2">Link</a>
<input value>
<div data-empty></div>

```

## prints {"mode":"copy"}: code

```
<div class="double" id='single' data-raw=unquoted></div>
<a href="https://example.com?a=1&amp;b=2">Link</a>
<input value="">
<div data-empty=''></div>

```
