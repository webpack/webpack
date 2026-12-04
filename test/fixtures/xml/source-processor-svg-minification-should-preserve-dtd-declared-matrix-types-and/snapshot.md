## tokenizes: tokens

```
doctype[0,67|10,13|-1,-1|-1,-1|15,65] attr[72,77|79,105|78,79|105,106]" open[67,107|68,71] attr[113,122|124,145|123,124|145,146]" open[107,148|108,112|146,147]/ attr[157,159|161,182|160,161|182,183]" attr[184,187|189,191|188,189|191,192]" open[148,194|149,156|192,193]/ close[194,200|196,199] end=200
```

## parses: tree

```
Document[0,200]
  childNodes[0]: Doctype[0,67] name="svg"
  childNodes[1]: Element[67,200] name="svg" name[68,71] content[107,194] startTag[67,107] endTag[194,200]
    attributes: Attribute[72,106] name="xmlns" value="http://www.w3.org/2000/svg" name[72,77] value[79,105]
    childNodes[0]: Element[107,148] name="path" selfClosing name[108,112] content[148,148] startTag[107,148]
      attributes: Attribute[113,146] name="transform" value="matrix(1 0 0 1 10 20)" name[113,122] value[124,145]
    childNodes[1]: Element[148,194] name="animate" selfClosing name[149,156] content[194,194] startTag[148,194]
      attributes[0]: Attribute[157,183] name="to" value="matrix(1 0 0 1 30 40)" name[157,159] value[161,182]
      attributes[1]: Attribute[184,192] name="dur" value="2s" name[184,187] value[189,191]
      attributes[2]: Attribute[-1,-1] name="attributeName" value="transform"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ATTLIST animate attributeName CDATA "transform">]><svg xmlns="http://www.w3.org/2000/svg"><path transform="matrix(1 0 0 1 10 20)"/><animate to="matrix(1 0 0 1 30 40)" dur="2s"/></svg>
```
