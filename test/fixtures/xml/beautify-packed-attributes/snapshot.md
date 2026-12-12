## tokenizes: tokens

```
attr[6,8|10,17|9,10|17,18]" attr[19,24|26,33|25,26|33,34]" attr[35,40|42,47|41,42|47,48]" attr[49,55|57,61|56,57|61,62]" attr[63,68|70,75|69,70|75,76]" attr[77,81|83,108|82,83|108,109]" open[0,110|1,5] text[110,116] open[116,119|117,118] text[119,123] close[123,127|125,126] text[127,132] attr[138,139|141,142|140,141|142,143]" attr[144,145|147,148|146,147|148,149]" attr[150,155|157,159|156,157|159,160]" attr[161,167|169,171|168,169|171,172]" attr[173,178|180,185|179,180|185,186]" attr[187,193|195,199|194,195|199,200]" open[132,202|133,137|200,201]/ close[202,209|204,208] text[209,210] end=210
```

## parses: tree

```
Document[0,210]
  childNodes: Element[0,209] name="root" name[1,5] content[110,202] startTag[0,110] endTag[202,209]
    attributes[0]: Attribute[6,18] name="id" value="example" name[6,8] value[10,17]
    attributes[1]: Attribute[19,34] name="class" value="one two" name[19,24] value[26,33]
    attributes[2]: Attribute[35,48] name="first" value="alpha" name[35,40] value[42,47]
    attributes[3]: Attribute[49,62] name="second" value="beta" name[49,55] value[57,61]
    attributes[4]: Attribute[63,76] name="third" value="gamma" name[63,68] value[70,75]
    attributes[5]: Attribute[77,109] name="note" value="keep these words together" name[77,81] value[83,108]
    childNodes[0]: Text[110,116] value="first "
    childNodes[1]: Element[116,127] name="b" name[117,118] content[119,123] startTag[116,119] endTag[123,127]
      childNodes: Text[119,123] value="bold"
    childNodes[2]: Text[127,132] value=" last"
    childNodes[3]: Element[132,202] name="item" selfClosing name[133,137] content[202,202] startTag[132,202]
      attributes[0]: Attribute[138,143] name="x" value="1" name[138,139] value[141,142]
      attributes[1]: Attribute[144,149] name="y" value="2" name[144,145] value[147,148]
      attributes[2]: Attribute[150,160] name="width" value="30" name[150,155] value[157,159]
      attributes[3]: Attribute[161,172] name="height" value="40" name[161,167] value[169,171]
      attributes[4]: Attribute[173,186] name="first" value="alpha" name[173,178] value[180,185]
      attributes[5]: Attribute[187,200] name="second" value="beta" name[187,193] value[195,199]
```

## prints {"mode":"beautify"}: code

```
<root
  id="example" class="one two" first="alpha" second="beta" third="gamma"
  note="keep these words together"
>first <b>bold</b> last<item x="1" y="2" width="30" height="40" first="alpha" second="beta"/></root>
```

## prints {"mode":"minify"}: code

```
<root id="example" class="one two" first="alpha" second="beta" third="gamma" note="keep these words together">first <b>bold</b> last<item x="1" y="2" width="30" height="40" first="alpha" second="beta"/></root>
```

## prints {"mode":"beautify","printWidth":40}: code

```
<root
  id="example" class="one two"
  first="alpha" second="beta"
  third="gamma"
  note="keep these words together"
>first <b>bold</b> last<item
  x="1" y="2" width="30" height="40"
  first="alpha" second="beta"
/></root>
```

## prints {"mode":"beautify","printWidth":120}: code

```
<root id="example" class="one two" first="alpha" second="beta" third="gamma" note="keep these words together">first <b>bold</b> last<item x="1" y="2" width="30" height="40" first="alpha" second="beta"/></root>
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4}: code

```
<root
    id="example" class="one two"
    first="alpha" second="beta"
    third="gamma"
    note="keep these words together"
>first <b>bold</b> last<item
    x="1" y="2" width="30" height="40"
    first="alpha" second="beta"
/></root>
```

## prints {"mode":"copy"}: code

```
<root id="example" class="one two" first="alpha" second="beta" third="gamma" note="keep these words together">first <b>bold</b> last<item x="1" y="2" width="30" height="40" first="alpha" second="beta"/></root>

```
