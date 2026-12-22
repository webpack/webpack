## tokenizes: tokens

```
doctype[0,183|10,13|-1,-1|-1,-1|15,181] attr[188,195|197,209|196,197|209,210]" attr[211,213|215,215|214,215|215,216]" attr[217,222|224,224|223,224|224,225]" attr[226,231|233,233|232,233|233,234]" open[183,235|184,187] attr[238,245|247,257|246,247|257,258]" open[235,260|236,237|258,259]/ close[260,266|262,265] end=266
```

## parses: tree

```
Document[0,266]
  childNodes[0]: Doctype[0,183] name="svg"
  childNodes[1]: Element[183,266] name="svg" name[184,187] content[235,260] startTag[183,235] endTag[260,266]
    attributes[0]: Attribute[188,210] name="xmlns:p" value="urn:override" name[188,195] value[197,209]
    attributes[1]: Attribute[211,216] name="id" name[211,213] value[215,215]
    attributes[2]: Attribute[217,225] name="class" name[217,222] value[224,224]
    attributes[3]: Attribute[226,234] name="style" name[226,231] value[233,233]
    attributes[4]: Attribute[-1,-1] name="xmlns" value="http://www.w3.org/2000/svg"
    childNodes: Element[235,260] name="g" selfClosing name[236,237] content[260,260] startTag[235,260]
      attributes: Attribute[238,258] name="xmlns:q" value="urn:unused" name[238,245] value[247,257]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE svg [<!ENTITY ns "http://www.w3.org/2000/svg"><!ATTLIST svg xmlns CDATA "&ns;" xmlns:p CDATA "urn:default" id CDATA "fallback" class CDATA #IMPLIED style CDATA "fill:red">]><svg xmlns:p="urn:override" id="" class="" style=""><g xmlns:q="urn:unused"/></svg>
```

## prints {"mode":"minify","removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true}: code

```
<!DOCTYPE svg [<!ENTITY ns "http://www.w3.org/2000/svg"><!ATTLIST svg xmlns CDATA "&ns;" xmlns:p CDATA "urn:default" id CDATA "fallback" class CDATA #IMPLIED style CDATA "fill:red">]><svg xmlns:p="urn:override" id="" class="" style=""><g/></svg>
```
