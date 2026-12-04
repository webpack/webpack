## tokenizes: tokens

```
doctype[0,117|10,11|-1,-1|-1,-1|13,115] open[117,120|118,119] text[120,128] close[128,132|130,131] end=132
```

## parses: tree

```
Document[0,132]
  childNodes[0]: Doctype[0,117] name="r"
  childNodes[1]: Element[117,132] name="r" name[118,119] content[120,128] startTag[117,120] endTag[128,132]
    childNodes: Text[120,128] value="]>&ext;"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r [ <!-- ] --> <?pi ]?> <!ENTITY q ']>'> <!ENTITY % p 'x'> <!ENTITY ext SYSTEM 'e.xml'> <!ELEMENT r ANY> ]><r>&q;&ext;</r>
```
