## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] attr[48,50|52,53|51,52|53,54]" open[40,56|41,47|54,55]/ open[56,66|57,65] attr[72,77|79,107|78,79|107,108]" attr[109,112|114,118|113,114|118,119]" attr[120,124|126,132|125,126|132,133]" open[66,135|67,71|133,134]/ close[135,146|137,145] attr[154,156|158,159|157,158|159,160]" open[146,162|147,153|160,161]/ open[162,169|163,167|167,168]/ close[169,175|171,174] end=175
```

## parses: tree

```
Document[0,175]
  childNodes: Element[0,175] name="svg" name[1,4] content[40,169] startTag[0,40] endTag[169,175]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Element[40,56] name="symbol" selfClosing name[41,47] content[56,56] startTag[40,56]
      attributes: Attribute[48,54] name="id" value="z" name[48,50] value[52,53]
    childNodes[1]: Element[56,146] name="metadata" name[57,65] content[66,135] startTag[56,66] endTag[135,146]
      childNodes: Element[66,135] name="link" selfClosing name[67,71] content[135,135] startTag[66,135]
        attributes[0]: Attribute[72,108] name="xmlns" value="http://www.w3.org/1999/xhtml" name[72,77] value[79,107]
        attributes[1]: Attribute[109,119] name="rel" value="help" name[109,112] value[114,118]
        attributes[2]: Attribute[120,133] name="href" value="a.html" name[120,124] value[126,132]
    childNodes[2]: Element[146,162] name="symbol" selfClosing name[147,153] content[162,162] startTag[146,162]
      attributes: Attribute[154,160] name="id" value="a" name[154,156] value[158,159]
    childNodes[3]: Element[162,169] name="defs" selfClosing name[163,167] content[169,169] startTag[162,169]
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><symbol id="z"/><metadata><link xmlns="http://www.w3.org/1999/xhtml" rel="help" href="a.html"/></metadata><symbol id="a"/><defs/></svg>
```

## prints {"xml":true,"mode":"minify","sortSvgSymbols":true,"removeSvgMetadata":true,"removeEmptyElements":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><symbol id="a"/><symbol id="z"/></svg>
```
