## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,28|22,27] text[28,29] close[29,37|31,36] attr[43,47|48,49] open[37,50|38,42] attr[56,59|60,63] open[50,64|51,55] open[64,71|65,70] text[71,96] close[96,104|98,103] close[104,111|106,110] end=111
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,111] name="body" name[16,20] content[21,104] startTag[15,21] endTag[104,111]
      childNodes[0]: Element[21,37] name="title" name[22,27] content[28,29] startTag[21,28] endTag[29,37]
        childNodes: Text[28,29] value="X"
      childNodes[1]: Element[37,50] name="meta" selfClosing name[38,42] content[50,50] startTag[37,50]
        attributes: Attribute[43,49] name="name" value="z" name[43,47] value[48,49]
      childNodes[2]: Element[50,64] name="link" selfClosing name[51,55] content[64,64] startTag[50,64]
        attributes: Attribute[56,63] name="rel" value="foo" name[56,59] value[60,63]
      childNodes[3]: Element[64,104] name="style" name[65,70] content[71,96] startTag[64,71] endTag[96,104]
        childNodes: Text[71,96] value="\nx { content:\"</style\" } "
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><title>X</title><meta name=z><link rel=foo><style>
x { content:"</style" } </style></body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,111] name="body" name[16,20] content[21,104] startTag[15,21] endTag[104,111]
      childNodes[0]: Element[21,37] name="title" name[22,27] content[28,29] startTag[21,28] endTag[29,37]
        childNodes: Text[28,29] value="X"
      childNodes[1]: Element[37,50] name="meta" selfClosing name[38,42] content[50,50] startTag[37,50]
        attributes: Attribute[43,49] name="name" value="z" name[43,47] value[48,49]
      childNodes[2]: Element[50,64] name="link" selfClosing name[51,55] content[64,64] startTag[50,64]
        attributes: Attribute[56,63] name="rel" value="foo" name[56,59] value[60,63]
      childNodes[3]: Element[64,104] name="style" name[65,70] content[71,96] startTag[64,71] endTag[96,104]
        childNodes: Text[71,96] value="\nx { content:\"</style\" } "
```
