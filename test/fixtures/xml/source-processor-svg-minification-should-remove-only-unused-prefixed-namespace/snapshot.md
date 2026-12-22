## tokenizes: tokens

```
attr[6,17|19,28|18,19|28,29]" open[0,30|1,5] attr[35,40|42,68|41,42|68,69]" attr[70,77|79,87|78,79|87,88]" attr[89,101|103,113|102,103|113,114]" open[30,115|31,34] open[115,124|116,122|122,123]/ attr[127,134|136,146|135,136|146,147]" open[124,149|125,126|147,148]/ attr[152,157|159,159|158,159|159,160]" attr[161,172|174,184|173,174|184,185]" open[149,187|150,151|185,186]/ attr[192,198|200,206|199,200|206,207]" open[187,209|188,191|207,208]/ close[209,215|211,214] close[215,222|217,221] end=222
```

## parses: tree

```
Document[0,222]
  childNodes: Element[0,222] name="root" name[1,5] content[30,215] startTag[0,30] endTag[215,222]
    attributes: Attribute[6,29] name="xmlns:outer" value="urn:outer" name[6,17] value[19,28]
    childNodes: Element[30,215] name="svg" name[31,34] content[115,209] startTag[30,115] endTag[209,215]
      attributes[0]: Attribute[35,69] name="xmlns" value="http://www.w3.org/2000/svg" name[35,40] value[42,68]
      attributes[1]: Attribute[70,88] name="xmlns:x" value="urn:used" name[70,77] value[79,87]
      attributes[2]: Attribute[89,114] name="xmlns:unused" value="urn:unused" name[89,101] value[103,113]
      childNodes[0]: Element[115,124] name="x:item" selfClosing name[116,122] content[124,124] startTag[115,124]
      childNodes[1]: Element[124,149] name="g" selfClosing name[125,126] content[149,149] startTag[124,149]
        attributes: Attribute[127,147] name="xmlns:x" value="urn:shadow" name[127,134] value[136,146]
      childNodes[2]: Element[149,187] name="g" selfClosing name[150,151] content[187,187] startTag[149,187]
        attributes[0]: Attribute[152,160] name="xmlns" name[152,157] value[159,159]
        attributes[1]: Attribute[161,185] name="xmlns:local" value="urn:unused" name[161,172] value[174,184]
      childNodes[3]: Element[187,209] name="use" selfClosing name[188,191] content[209,209] startTag[187,209]
        attributes: Attribute[192,207] name="x:href" value="#shape" name[192,198] value[200,206]
```

## prints {"mode":"beautify"}: code

```
<root xmlns:outer="urn:outer"><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:used"
  xmlns:unused="urn:unused"
><x:item/><g xmlns:x="urn:shadow"/><g xmlns="" xmlns:local="urn:unused"/><use x:href="#shape"/></svg></root>
```

## prints {"mode":"minify"}: code

```
<root xmlns:outer="urn:outer"><svg xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:used" xmlns:unused="urn:unused"><x:item/><g xmlns:x="urn:shadow"/><g xmlns="" xmlns:local="urn:unused"/><use x:href="#shape"/></svg></root>
```

## prints {"mode":"copy"}: code

```
<root xmlns:outer="urn:outer"><svg xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:used" xmlns:unused="urn:unused"><x:item/><g xmlns:x="urn:shadow"/><g xmlns="" xmlns:local="urn:unused"/><use x:href="#shape"/></svg></root>
```

## prints {"mode":"minify","removeUnusedSvgNamespaces":true}: code

```
<root xmlns:outer="urn:outer"><svg xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:used"><x:item/><g/><g xmlns=""/><use x:href="#shape"/></svg></root>
```

## prints {"mode":"minify","removeUnusedSvgNamespaces":false}: code

```
<root xmlns:outer="urn:outer"><svg xmlns="http://www.w3.org/2000/svg" xmlns:x="urn:used" xmlns:unused="urn:unused"><x:item/><g xmlns:x="urn:shadow"/><g xmlns="" xmlns:local="urn:unused"/><use x:href="#shape"/></svg></root>
```
