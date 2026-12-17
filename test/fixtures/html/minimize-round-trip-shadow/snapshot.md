## tokenizes: tokens

```
open[0,8|1,7] attr[18,32|34,38|33,34|38,39]" attr[40,64|66,66|65,66|66,67]" attr[68,86|88,88|87,88|88,89]" open[8,90|9,17] open[90,97|91,96] text[97,114] close[114,122|116,121] open[122,125|123,124] text[125,134] close[134,138|136,137] attr[144,148|150,151|149,150|151,152]" open[138,153|139,143] close[153,160|155,159] close[160,171|162,170] attr[174,178|180,181|179,180|181,182]" open[171,183|172,173] text[183,188] close[188,192|190,191] close[192,201|194,200] open[201,209|202,208] attr[219,233|235,241|234,235|241,242]" open[209,243|210,218] open[243,251|244,250] attr[261,275|277,281|276,277|281,282]" open[251,283|252,260] open[283,286|284,285] text[286,292] close[292,296|294,295] close[296,307|298,306] close[307,316|309,315] close[316,327|318,326] close[327,336|329,335] text[336,337] end=337
```

## parses: tree

```
Document[0,337]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,201] name="host-a" name[1,7] content[8,192] startTag[0,8] endTag[192,201]
        childNodes[0]: Element[8,171] name="template" name[9,17] content[90,160] startTag[8,90] endTag[160,171]
          content: DocumentFragment[0,0]
            childNodes[0]: Element[90,122] name="style" name[91,96] content[97,114] startTag[90,97] endTag[114,122]
              childNodes: Text[97,114] value="p { color : red }"
            childNodes[1]: Element[122,138] name="p" name[123,124] content[125,134] startTag[122,125] endTag[134,138]
              childNodes: Text[125,134] value="in shadow"
            childNodes[2]: Element[138,160] name="slot" name[139,143] content[153,153] startTag[138,153] endTag[153,160]
              attributes: Attribute[144,152] name="name" value="s" name[144,148] value[150,151]
          attributes[0]: Attribute[18,39] name="shadowrootmode" value="open" name[18,32] value[34,38]
          attributes[1]: Attribute[40,67] name="shadowrootdelegatesfocus" name[40,64] value[66,66]
          attributes[2]: Attribute[68,89] name="shadowrootclonable" name[68,86] value[88,88]
        childNodes[1]: Element[171,192] name="p" name[172,173] content[183,188] startTag[171,183] endTag[188,192]
          attributes: Attribute[174,182] name="slot" value="s" name[174,178] value[180,181]
          childNodes: Text[183,188] value="light"
      childNodes[1]: Element[201,336] name="host-b" name[202,208] content[209,327] startTag[201,209] endTag[327,336]
        childNodes: Element[209,327] name="template" name[210,218] content[243,316] startTag[209,243] endTag[316,327]
          content: DocumentFragment[0,0]
            childNodes: Element[243,316] name="host-c" name[244,250] content[251,307] startTag[243,251] endTag[307,316]
              childNodes: Element[251,307] name="template" name[252,260] content[283,296] startTag[251,283] endTag[296,307]
                content: DocumentFragment[0,0]
                  childNodes: Element[283,296] name="i" name[284,285] content[286,292] startTag[283,286] endTag[292,296]
                    childNodes: Text[286,292] value="nested"
                attributes: Attribute[261,282] name="shadowrootmode" value="open" name[261,275] value[277,281]
          attributes: Attribute[219,242] name="shadowrootmode" value="closed" name[219,233] value[235,241]
      childNodes[2]: Text[336,337] value="\n"
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<host-a
  ><template
    shadowrootmode="open"
    shadowrootdelegatesfocus=""
    shadowrootclonable=""
    ><style>p { color : red }</style
    ><p>in shadow</p
    ><slot name="s"></slot></template
  ><p slot="s">light</p></host-a
><host-b
  ><template shadowrootmode="closed"
    ><host-c
      ><template shadowrootmode="open"><i>nested</i></template></host-c
    ></template
  ></host-b
>

```

## prints {"mode":"minify"}: code

```
<host-a><template shadowrootmode=open shadowrootdelegatesfocus shadowrootclonable><style>p { color : red }</style><p>in shadow</p><slot name=s></slot></template><p slot=s>light</p></host-a><host-b><template shadowrootmode=closed><host-c><template shadowrootmode=open><i>nested</i></template></host-c></template></host-b>

```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<host-a><template shadowrootmode=open shadowrootdelegatesfocus shadowrootclonable><style>p{color:red}</style><p>in shadow</p><slot name=s></slot></template><p slot=s>light</p></host-a><host-b><template shadowrootmode=closed><host-c><template shadowrootmode=open><i>nested</i></template></host-c></template></host-b>

```

## prints {"mode":"copy"}: code

```
<host-a><template shadowrootmode="open" shadowrootdelegatesfocus="" shadowrootclonable=""><style>p { color : red }</style><p>in shadow</p><slot name="s"></slot></template><p slot="s">light</p></host-a><host-b><template shadowrootmode="closed"><host-c><template shadowrootmode="open"><i>nested</i></template></host-c></template></host-b>

```
