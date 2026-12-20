## tokenizes: tokens

```
doctype[0,47|10,11|-1,-1|-1,-1|13,45] attr[50,51|53,59|52,53|59,60]" open[47,62|48,49|60,61]/ text[62,63] end=63
```

## parses: tree

```
Document[0,63]
  childNodes[0]: Doctype[0,47] name="d"
  childNodes[1]: Element[47,62] name="d" selfClosing name[48,49] content[62,62] startTag[47,62]
    attributes: Attribute[50,60] name="a" value="1 2" name[50,51] value[53,59]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE d [<!ATTLIST d a NMTOKENS #IMPLIED>]><d a=" 1  2 "/>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE d [<!ATTLIST d a NMTOKENS #IMPLIED>]><d a=" 1  2 "/>

```
