## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,23|17,22] text[23,24] close[24,32|26,31] text[32,33] comment[33,313|37,310|33,37]<!-- text[313,314] attr[319,324|326,336|325,326|336,337]" open[314,338|315,318] text[338,368] close[368,374|370,373] text[374,375] attr[380,385|387,409|386,387|409,410]" open[375,411|376,379] text[411,444] close[444,450|446,449] text[450,451] attr[456,461|463,474|462,463|474,475]" open[451,476|452,455] text[476,513] close[513,519|515,518] text[519,520] open[520,527|521,526] text[527,551] close[551,559|553,558] text[559,560] end=560
```

## parses: tree

```
Document[0,560]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[16,32] name="title" name[17,22] content[23,24] startTag[16,23] endTag[24,32]
        childNodes: Text[23,24] value="t"
      childNodes[1]: Text[32,33] value="\n"
      childNodes[2]: Comment[33,313] value=" CSS Syntax 4.3.5 ends a string at the end of its input, so each value\n     below is valid and the minifier writes the closing quote itself. A raw\n     newline would end them as bad-strings instead, which is a different case\n     and is covered by css/minimize-bad-string. "
      childNodes[3]: Text[313,314] value="\n"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[314,374] name="div" name[315,318] content[338,368] startTag[314,338] endTag[368,374]
        attributes: Attribute[319,337] name="style" value="content:'a" name[319,324] value[326,336]
        childNodes: Text[338,368] value="a string the value leaves open"
      childNodes[1]: Text[374,375] value="\n"
      childNodes[2]: Element[375,450] name="div" name[376,379] content[411,444] startTag[375,411] endTag[444,450]
        attributes: Attribute[380,410] name="style" value="font-family:'Some Face" name[380,385] value[387,409]
        childNodes: Text[411,444] value="the same, where unquoting applies"
      childNodes[3]: Text[450,451] value="\n"
      childNodes[4]: Element[451,519] name="div" name[452,455] content[476,513] startTag[451,476] endTag[513,519]
        attributes: Attribute[456,475] name="style" value="content:'b\\" name[456,461] value[463,474]
        childNodes: Text[476,513] value="the same, with the quote escaped away"
      childNodes[5]: Text[519,520] value="\n"
      childNodes[6]: Element[520,559] name="style" name[521,526] content[527,551] startTag[520,527] endTag[551,559]
        childNodes: Text[527,551] value=".a::before { content: 'c"
      childNodes[7]: Text[559,560] value="\n"
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<title>t</title>
<!-- CSS Syntax 4.3.5 ends a string at the end of its input, so each value
     below is valid and the minifier writes the closing quote itself. A raw
     newline would end them as bad-strings instead, which is a different case
     and is covered by css/minimize-bad-string. -->
<div style="content:'a">a string the value leaves open</div>
<div style="font-family:'Some Face">the same, where unquoting applies</div>
<div style="content:'b\">the same, with the quote escaped away</div>
<style>.a::before { content: 'c</style>

```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><div style="content:'a">a string the value leaves open</div>
<div style="font-family:'Some Face">the same, where unquoting applies</div>
<div style="content:'b\">the same, with the quote escaped away</div>
<style>.a::before { content: 'c</style>

```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<!doctype html><title>t</title><div style='content:"a"'>a string the value leaves open</div>
<div style="font-family:Some Face">the same, where unquoting applies</div>
<div style='content:"b"'>the same, with the quote escaped away</div>
<style>.a:before{content:"c"}</style>

```

## prints {"mode":"copy"}: code

```
<!doctype html>
<title>t</title>
<!-- CSS Syntax 4.3.5 ends a string at the end of its input, so each value
     below is valid and the minifier writes the closing quote itself. A raw
     newline would end them as bad-strings instead, which is a different case
     and is covered by css/minimize-bad-string. -->
<div style="content:'a">a string the value leaves open</div>
<div style="font-family:'Some Face">the same, where unquoting applies</div>
<div style="content:'b\">the same, with the quote escaped away</div>
<style>.a::before { content: 'c</style>

```
