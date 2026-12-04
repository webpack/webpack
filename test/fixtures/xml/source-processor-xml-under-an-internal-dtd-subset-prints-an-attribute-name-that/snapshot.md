## tokenizes: tokens

```
doctype[0,40|10,11|-1,-1|-1,-1|13,38] open[40,44|41,42|42,43]/ end=44
```

## parses: tree

```
Document[0,44]
  childNodes[0]: Doctype[0,40] name="d"
  childNodes[1]: Element[40,44] name="d" selfClosing name[41,42] content[44,44] startTag[40,44]
    attributes: Attribute[-1,-1] name="1x" value="v"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ATTLIST d 1x CDATA "v">]><d/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ATTLIST d 1x CDATA "v">]><d/>
```
