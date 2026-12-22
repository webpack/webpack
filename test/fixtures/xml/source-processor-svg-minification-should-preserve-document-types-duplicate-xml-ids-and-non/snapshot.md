## tokenizes: tokens

```
attr[7,14|16,42|15,16|42,43]" attr[44,53|55,62|54,55|62,63]" open[0,64|1,6] comment[64,78|66,76|64,66]<? attr[88,94|96,97|95,96|97,98]" attr[99,101|103,104|102,103|104,105]" open[78,107|79,87|105,106]/ attr[117,123|125,126|124,125|126,127]" open[107,129|108,116|127,128]/ close[129,137|131,136] end=137
```

## parses: tree

```
Document[0,137]
  childNodes: Element[0,137] name="s:svg" name[1,6] content[64,129] startTag[0,64] endTag[129,137]
    attributes[0]: Attribute[7,43] name="xmlns:s" value="http://www.w3.org/2000/svg" name[7,14] value[16,42]
    attributes[1]: Attribute[44,63] name="xml:space" value="default" name[44,53] value[55,62]
    childNodes[0]: ProcessingInstruction[64,78] name="other" value="data"
    childNodes[1]: Element[78,107] name="s:symbol" selfClosing name[79,87] content[107,107] startTag[78,107]
      attributes[0]: Attribute[88,98] name="xml:id" value="z" name[88,94] value[96,97]
      attributes[1]: Attribute[99,105] name="id" value="b" name[99,101] value[103,104]
    childNodes[2]: Element[107,129] name="s:symbol" selfClosing name[108,116] content[129,129] startTag[107,129]
      attributes: Attribute[117,127] name="xml:id" value="a" name[117,123] value[125,126]
```

## prints {"mode":"beautify"}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg" xml:space="default"><?other data?><s:symbol xml:id="z" id="b"/><s:symbol xml:id="a"/></s:svg>
```

## prints {"mode":"minify","sortSvgSymbols":true}: code

```
<s:svg xmlns:s="http://www.w3.org/2000/svg" xml:space="default"><?other data?><s:symbol xml:id="a"/><s:symbol xml:id="z" id="b"/></s:svg>
```
