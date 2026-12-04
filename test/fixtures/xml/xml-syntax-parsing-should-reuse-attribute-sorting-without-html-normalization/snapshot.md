## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" attr[40,47|49,57|48,49|57,58]" attr[59,66|68,75|67,68|75,76]" open[0,77|1,4] attr[80,81|83,84|82,83|84,85]" attr[86,92|94,100|93,94|100,101]" attr[102,103|105,106|104,105|106,107]" attr[108,113|115,118|114,115|118,119]" open[77,121|78,79|119,120]/ attr[127,128|130,131|129,130|131,132]" open[121,134|122,126|132,133]/ close[134,140|136,139] end=140
```

## parses: tree

```
Document[0,140]
  childNodes: Element[0,140] name="svg" name[1,4] content[77,134] startTag[0,77] endTag[134,140]
    attributes[0]: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    attributes[1]: Attribute[40,58] name="xmlns:x" value="urn:test" name[40,47] value[49,57]
    attributes[2]: Attribute[59,76] name="viewBox" value="0 0 1 1" name[59,66] value[68,75]
    childNodes[0]: Element[77,121] name="g" selfClosing name[78,79] content[121,121] startTag[77,121]
      attributes[0]: Attribute[80,85] name="z" value="1" name[80,81] value[83,84]
      attributes[1]: Attribute[86,101] name="x:href" value="#shape" name[86,92] value[94,100]
      attributes[2]: Attribute[102,107] name="Z" value="2" name[102,103] value[105,106]
      attributes[3]: Attribute[108,119] name="class" value="b a" name[108,113] value[115,118]
    childNodes[1]: Element[121,134] name="path" selfClosing name[122,126] content[134,134] startTag[121,134]
      attributes: Attribute[127,132] name="z" value="3" name[127,128] value[130,131]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:test" viewBox="0 0 1 1"><g z="1" x:href="#shape" Z="2" class="b a"/><path z="3"/></svg>
```

## prints {"xml":true,"mode":"minify","sortAttributes":true}: code

```
<svg viewBox="0 0 1 1" xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:test"><g z="1" Z="2" class="b a" x:href="#shape"/><path z="3"/></svg>
```
