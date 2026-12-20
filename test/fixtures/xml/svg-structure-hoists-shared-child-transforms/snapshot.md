## tokenizes: tokens

```
attr[5,10|12,38|11,12|38,39]" open[0,40|1,4] text[40,41] attr[44,53|55,65|54,55|65,66]" open[41,67|42,43] attr[73,82|84,92|83,84|92,93]" attr[94,95|97,103|96,97|103,104]" open[67,106|68,72|104,105]/ attr[114,123|125,133|124,125|133,134]" attr[135,136|138,139|137,138|139,140]" open[106,142|107,113|140,141]/ close[142,146|144,145] text[146,147] attr[150,157|159,161|158,159|161,162]" open[147,163|148,149] attr[169,178|180,192|179,180|192,193]" attr[194,195|197,203|196,197|203,204]" open[163,206|164,168|204,205]/ attr[212,221|223,235|222,223|235,236]" attr[237,238|240,246|239,240|246,247]" open[206,249|207,211|247,248]/ close[249,253|251,252] text[253,254] close[254,260|256,259] text[260,261] end=261
```

## parses: tree

```
Document[0,261]
  childNodes: Element[0,260] name="svg" name[1,4] content[40,254] startTag[0,40] endTag[254,260]
    attributes: Attribute[5,39] name="xmlns" value="http://www.w3.org/2000/svg" name[5,10] value[12,38]
    childNodes[0]: Text[40,41] value="\n"
    childNodes[1]: Element[41,146] name="g" name[42,43] content[67,142] startTag[41,67] endTag[142,146]
      attributes: Attribute[44,66] name="transform" value="rotate(45)" name[44,53] value[55,65]
      childNodes[0]: Element[67,106] name="path" selfClosing name[68,72] content[106,106] startTag[67,106]
        attributes[0]: Attribute[73,93] name="transform" value="scale(2)" name[73,82] value[84,92]
        attributes[1]: Attribute[94,104] name="d" value="M0 0h1" name[94,95] value[97,103]
      childNodes[1]: Element[106,142] name="circle" selfClosing name[107,113] content[142,142] startTag[106,142]
        attributes[0]: Attribute[114,134] name="transform" value="scale(2)" name[114,123] value[125,133]
        attributes[1]: Attribute[135,140] name="r" value="1" name[135,136] value[138,139]
    childNodes[2]: Text[146,147] value="\n"
    childNodes[3]: Element[147,253] name="g" name[148,149] content[163,249] startTag[147,163] endTag[249,253]
      attributes: Attribute[150,162] name="opacity" value=".5" name[150,157] value[159,161]
      childNodes[0]: Element[163,206] name="path" selfClosing name[164,168] content[206,206] startTag[163,206]
        attributes[0]: Attribute[169,193] name="transform" value="translate(1)" name[169,178] value[180,192]
        attributes[1]: Attribute[194,204] name="d" value="M0 0h1" name[194,195] value[197,203]
      childNodes[1]: Element[206,249] name="path" selfClosing name[207,211] content[249,249] startTag[206,249]
        attributes[0]: Attribute[212,236] name="transform" value="translate(1)" name[212,221] value[223,235]
        attributes[1]: Attribute[237,247] name="d" value="M0 0h2" name[237,238] value[240,246]
    childNodes[4]: Text[253,254] value="\n"
```

## prints {"mode":"beautify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="rotate(45)"><path transform="scale(2)" d="M0 0h1"/><circle transform="scale(2)" r="1"/></g>
<g opacity=".5"><path transform="translate(1)" d="M0 0h1"/><path transform="translate(1)" d="M0 0h2"/></g>
</svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"shortenSvgNumbers":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="rotate(45) scale(2)"><path d="M0 0h1"/><circle r="1"/></g><g opacity=".5" transform="translate(1)"><path d="M0 0h1"/><path d="M0 0h2"/></g></svg>
```

## prints {"mode":"minify","collapseWhitespace":true,"cleanupSvgStructure":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><g transform="rotate(45) scale(2)"><path d="M0 0h1"/><circle r="1"/></g><g opacity=".5" transform="translate(1)"><path d="M0 0h1"/><path d="M0 0h2"/></g></svg>
```

## prints {"mode":"copy"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g transform="rotate(45)"><path transform="scale(2)" d="M0 0h1"/><circle transform="scale(2)" r="1"/></g>
<g opacity=".5"><path transform="translate(1)" d="M0 0h1"/><path transform="translate(1)" d="M0 0h2"/></g>
</svg>

```
