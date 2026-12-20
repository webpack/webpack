## tokenizes: tokens

```
doctype[0,122|10,11|-1,-1|-1,-1|13,120] attr[125,126|128,132|127,128|132,133]' open[122,134|123,124] open[134,138|135,136|136,137]/ close[138,142|140,141] end=142
```

## parses: tree

```
Document[0,142]
  childNodes[0]: Doctype[0,122] name="r"
  childNodes[1]: Element[122,142] name="r" name[123,124] content[134,138] startTag[122,134] endTag[138,142]
    attributes[0]: Attribute[125,133] name="a" value="mine" name[125,126] value[128,132]
    attributes[1]: Attribute[-1,-1] name="b" value="y"
    childNodes: Element[134,138] name="e" selfClosing name[135,136] content[138,138] startTag[134,138]
      attributes: Attribute[-1,-1] name="f" value="g"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE r [<!ATTLIST r a CDATA 'one' b ( x | y ) #FIXED ' y ' c CDATA #REQUIRED a CDATA 'two'><!ATTLIST e f CDATA 'g'>]><r a='mine'><e/></r>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE r [<!ATTLIST r a CDATA 'one' b ( x | y ) #FIXED ' y ' c CDATA #REQUIRED a CDATA 'two'><!ATTLIST e f CDATA 'g'>]><r a="mine"><e/></r>
```
