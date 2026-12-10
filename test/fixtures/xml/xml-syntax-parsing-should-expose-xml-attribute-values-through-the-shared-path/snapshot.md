## tokenizes: tokens

```
doctype[0,44|10,14|-1,-1|-1,-1|16,42] attr[50,55|57,82|56,57|82,83]" open[44,85|45,49|83,84]/ end=85
```

## parses: tree

```
Document[0,85]
  childNodes[0]: Doctype[0,44] name="Root"
  childNodes[1]: Element[44,85] name="Root" selfClosing name[45,49] content[85,85] startTag[44,85]
    attributes: Attribute[50,83] name="value" value="declared &&nbsp;" name[50,55] value[57,82]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE Root [<!ENTITY value "declared">]><Root value="&value;	&amp;&#x80;&nbsp;"/>
```

## prints {"mode":"minify"}: code

```
<!DOCTYPE Root [<!ENTITY value "declared">]><Root value="declared &amp;&amp;nbsp;"/>
```
