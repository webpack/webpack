## tokenizes: tokens

```
doctype[0,144|10,13|-1,-1|-1,-1|15,142] attr[149,154|156,182|155,156|182,183]" attr[184,188|190,197|189,190|197,198]" open[144,199|145,148] attr[205,206|208,224|207,208|224,225]" attr[226,235|237,251|236,237|251,252]" open[199,254|200,204|252,253]/ open[254,258|255,256|256,257]/ close[258,264|260,263] end=264
```

## parses: tree

```
Document[0,264]
  childNodes[0]: Doctype[0,144] name="svg"
  childNodes[1]: Element[144,264] name="svg" name[145,148] content[199,258] startTag[144,199] endTag[258,264]
    attributes[0]: Attribute[149,183] name="xmlns" value="http://www.w3.org/2000/svg" name[149,154] value[156,182]
    attributes[1]: Attribute[184,198] name="fill" value="#ff0000" name[184,188] value[190,197]
    childNodes[0]: Element[199,254] name="path" selfClosing name[200,204] content[254,254] startTag[199,254]
      attributes[0]: Attribute[205,225] name="d" value="M000 000L001 002" name[205,206] value[208,224]
      attributes[1]: Attribute[226,252] name="transform" value="scale(001 001)" name[226,235] value[237,251]
    childNodes[1]: Element[254,258] name="g" selfClosing name[255,256] content[258,258] startTag[254,258]
      attributes: Attribute[-1,-1] name="id" value="kept"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE svg [<!ATTLIST svg fill CDATA #FIXED "#ff0000"><!ATTLIST path d CDATA #IMPLIED transform CDATA #IMPLIED><!ATTLIST g id CDATA "kept">]><svg xmlns="http://www.w3.org/2000/svg" fill="#ff0000"><path d="M000 000L001 002" transform="scale(001 001)"/><g/></svg>
```
