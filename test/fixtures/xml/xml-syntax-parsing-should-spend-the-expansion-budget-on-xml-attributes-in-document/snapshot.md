## tokenizes: tokens

```
length 650, sha256 238bd5304a7a40f6
doctype[0,400029|10,11|-1,-1|-1,-1|13,400027] open[400029,400032|400030,400031] attr[400035,400036|400038,400041|400037,400038|400041,400042]" attr[400043,400044|400046,400047|400045,400046|400047,400
…
00074,400077|400073,400074|400077,400078]" attr[400079,400080|400082,400083|400081,400082|400083,400084]" open[400068,400086|400069,400070|400084,400085]/ close[400086,400090|400088,400089] end=400090
```

## parses: tree

```
length 801226, sha256 ed5f8612ff484bf5
Document[0,400090]
  childNodes[0]: Doctype[0,400029] name="r"
  childNodes[1]: Element[400029,400090] name="r" name[400030,400031] content[400032,400086] startTag[400029,400032] endTag[400086,400090]
…
tes[0]: Attribute[400071,400078] name="v" value="&e;" name[400071,400072] value[400074,400077]
      attributes[1]: Attribute[400079,400084] name="p" value="3" name[400079,400080] value[400082,400083]
```

## prints {"xml":true,"mode":"minify"}: code

```
length 400090, sha256 c78f2ade82d69245
<!DOCTYPE r [<!ENTITY e "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
…
xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx">]><r><a v="&e;" p="1"/><b p="2" v="&e;"/><c v="&e;" p="3"/></r>
```
