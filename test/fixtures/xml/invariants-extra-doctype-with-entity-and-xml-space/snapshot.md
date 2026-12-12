## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] doctype[39,85|49,52|-1,-1|-1,-1|54,83] text[85,86] attr[91,96|98,124|97,98|124,125]" attr[126,135|137,145|136,137|145,146]" attr[147,154|156,165|155,156|165,166]" open[86,167|87,90] text[167,170] attr[176,177|179,180|178,179|180,181]" attr[182,183|185,186|184,185|186,187]" open[170,188|171,175] text[188,201] close[201,208|203,207] text[208,209] close[209,215|211,214] text[215,216] end=216
```

## parses: tree

```
Document[0,216]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Doctype[39,85] name="svg"
  childNodes[2]: Element[86,215] name="svg" name[87,90] content[167,209] startTag[86,167] endTag[209,215]
    attributes[0]: Attribute[91,125] name="xmlns" value="http://www.w3.org/2000/svg" name[91,96] value[98,124]
    attributes[1]: Attribute[126,146] name="xml:space" value="preserve" name[126,135] value[137,145]
    attributes[2]: Attribute[147,166] name="viewBox" value="0 0 10 10" name[147,154] value[156,165]
    childNodes[0]: Text[167,170] value="\n  "
    childNodes[1]: Element[170,208] name="text" name[171,175] content[188,201] startTag[170,188] endTag[201,208]
      attributes[0]: Attribute[176,181] name="x" value="1" name[176,177] value[179,180]
      attributes[1]: Attribute[182,187] name="y" value="5" name[182,183] value[185,186]
      childNodes: Text[188,201] value="webpack  test"
    childNodes[2]: Text[208,209] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE svg [
  <!ENTITY brand "webpack">
]><svg
  xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 10 10"
>
  <text x="1" y="5">&brand;  test</text>
</svg>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE svg [
  <!ENTITY brand "webpack">
]><svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 10 10">
  <text x="1" y="5">webpack  test</text>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE svg [
  <!ENTITY brand "webpack">
]>
<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" viewBox="0 0 10 10">
  <text x="1" y="5">&brand;  test</text>
</svg>

```
