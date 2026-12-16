## tokenizes: tokens

```
warning[12,13]:invalid-character-sequence-after-doctype-name doctype[0,37|10,11|-1,-1|-1,-1]! text[37,39] attr[42,43|45,46|44,45|46,47]" attr[48,49|51,52|50,51|52,53]" open[39,55|40,41|53,54]/ attr[58,59|61,62|60,61|62,63]" open[55,65|56,57|63,64]/ end=65
```

## parses: tree

```
Document[0,65]
  childNodes[0]: Doctype[0,37] name="d"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[37,39] value="]>"
      childNodes[1]: Element[39,65] name="d" name[40,41] content[55,65] startTag[39,55]
        attributes[0]: Attribute[42,47] name="c" value="2" name[42,43] value[45,46]
        attributes[1]: Attribute[48,53] name="b" value="1" name[48,49] value[51,52]
        childNodes: Element[55,65] name="e" name[56,57] content[65,65] startTag[55,65]
          attributes: Attribute[58,63] name="c" value="3" name[58,59] value[61,62]
```

## parses: errors

```
warning[12,13]:invalid-character-sequence-after-doctype-name warning[0,37]:unknown-doctype warning[39,55]:non-void-html-element-start-tag-with-trailing-solidus warning[55,65]:non-void-html-element-start-tag-with-trailing-solidus warning[65,65]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype d [<!ATTLIST d a CDATA "v">]><d c="2" b="1" /><e c="3" /></e></d>
```

## prints {"mode":"minify"}: code

```
<!doctype d [<!ATTLIST d a CDATA "v">]><d c=2 b=1><e c=3></e></d>
```

## prints {"xml":true,"mode":"minify","sortAttributes":true}: code

```
<!DOCTYPE d [<!ATTLIST d a CDATA "v">]><d c="2" b="1"/><e c="3"/>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE d [<!ATTLIST d a CDATA "v">]><d c="2" b="1"/><e c="3"/>
```
