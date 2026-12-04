## tokenizes: tokens

```
attr[5,12|14,21|13,14|21,22]" attr[23,28|30,56|29,30|56,57]" attr[58,65|67,75|66,67|75,76]" open[0,77|1,4] attr[80,81|83,84|82,83|84,85]" attr[86,87|89,90|88,89|90,91]" attr[92,97|99,102|98,99|102,103]" attr[104,110|112,118|111,112|118,119]" open[77,121|78,79|119,120]/ attr[127,128|130,131|129,130|131,132]" open[121,134|122,126|132,133]/ close[134,140|136,139] end=140
```

## parses: tree

```
Document[0,140]
  childNodes: Element[0,140] name="svg" name[1,4] content[77,134] startTag[0,77] endTag[134,140]
    attributes[0]: Attribute[5,22] name="viewBox" value="0 0 1 1" name[5,12] value[14,21]
    attributes[1]: Attribute[23,57] name="xmlns" value="http://www.w3.org/2000/svg" name[23,28] value[30,56]
    attributes[2]: Attribute[58,76] name="xmlns:x" value="urn:test" name[58,65] value[67,75]
    childNodes[0]: Element[77,121] name="g" selfClosing name[78,79] content[121,121] startTag[77,121]
      attributes[0]: Attribute[80,85] name="z" value="1" name[80,81] value[83,84]
      attributes[1]: Attribute[86,91] name="Z" value="2" name[86,87] value[89,90]
      attributes[2]: Attribute[92,103] name="class" value="b a" name[92,97] value[99,102]
      attributes[3]: Attribute[104,119] name="x:href" value="#shape" name[104,110] value[112,118]
    childNodes[1]: Element[121,134] name="path" selfClosing name[122,126] content[134,134] startTag[121,134]
      attributes: Attribute[127,132] name="z" value="3" name[127,128] value[130,131]
```

## prints {"xml":true,"mode":"minify"}: code

```
<svg viewBox="0 0 1 1" xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:test"><g z="1" Z="2" class="b a" x:href="#shape"/><path z="3"/></svg>
```

## prints {"xml":true,"mode":"minify","sortAttributes":true}: code

```
<svg viewBox="0 0 1 1" xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:test"><g z="1" Z="2" class="b a" x:href="#shape"/><path z="3"/></svg>
```
