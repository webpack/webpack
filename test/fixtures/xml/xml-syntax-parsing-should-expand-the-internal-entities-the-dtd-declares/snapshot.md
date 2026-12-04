## tokenizes: tokens

```
doctype[0,123|10,13|-1,-1|-1,-1|15,121] attr[128,133|135,139|134,135|139,140]" open[123,141|124,127] text[141,147] close[147,153|149,152] end=153
```

## parses: tree

```
Document[0,153]
  childNodes[0]: Doctype[0,123] name="svg"
  childNodes[1]: Element[123,153] name="svg" name[124,127] content[141,147] startTag[123,141] endTag[147,153]
    attributes: Attribute[128,140] name="xmlns" value="http://www.w3.org/2000/svg" name[128,133] value[135,139]
    childNodes: Text[141,147] value="http://www.w3.org/2000/svg & &undeclared;"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ENTITY ns "http://www.w3.org/2000/svg"><!ENTITY both "&ns; &#38;amp; &undeclared;"><!ENTITY ns "second">]><svg xmlns="&ns;">&both;</svg>
```

## parses {"check":{"fixture":"decodedAttributes"}}: tree

```
Document[0,153]
  childNodes[0]: Doctype[0,123] name="svg"
  childNodes[1]: Element[123,153] name="svg" name[124,127] content[141,147] startTag[123,141] endTag[147,153]
    attributes: Attribute[128,140] name="xmlns" value="http://www.w3.org/2000/svg" name[128,133] value[135,139]
    childNodes: Text[141,147] value="http://www.w3.org/2000/svg & &undeclared;"
```

## parses {"check":{"fixture":"decodedAttributes"}}: check

```
[["&ns;","http://www.w3.org/2000/svg"]]
```
