## tokenizes: tokens

```
comment[0,21|2,19|0,2]<? attr[27,28|30,31|29,30|31,32]" open[21,33|22,26] open[33,40|34,39] text[40,44] close[44,52|46,51] comment[52,62|56,59|52,56]<!-- open[62,70|63,68|68,69]/ close[70,77|72,76] end=77
```

## parses: tree

```
Document[0,77]
  childNodes[0]: ProcessingInstruction[0,21] name="xml" value="version=\"1.0\""
  childNodes[1]: Element[21,77] name="root" name[22,26] content[33,70] startTag[21,33] endTag[70,77]
    attributes: Attribute[27,32] name="a" value="1" name[27,28] value[30,31]
    childNodes[0]: Element[33,52] name="child" name[34,39] content[40,44] startTag[33,40] endTag[44,52]
      childNodes: Text[40,44] value="text"
    childNodes[1]: Comment[52,62] value=" c "
    childNodes[2]: Element[62,70] name="empty" selfClosing name[63,68] content[70,70] startTag[62,70]
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0"?><root a="1"><child>text</child><!-- c --><empty/></root>
```

## prints {"mode":"minify"}: code

```
<root a="1"><child>text</child><empty/></root>
```
