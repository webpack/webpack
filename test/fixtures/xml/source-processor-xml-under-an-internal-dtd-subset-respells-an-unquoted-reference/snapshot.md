## tokenizes: tokens

```
doctype[0,47|10,11|-1,-1|-1,-1|13,45] attr[50,51|52,55] attr[56,57|59,62|58,59|62,63]' open[47,65|48,49|63,64]/ end=65
```

## parses: tree

```
Document[0,65]
  childNodes[0]: Doctype[0,47] name="d"
  childNodes[1]: Element[47,65] name="d" selfClosing name[48,49] content[65,65] startTag[47,65]
    attributes[0]: Attribute[50,55] name="a" value="a long replacement" name[50,51] value[52,55]
    attributes[1]: Attribute[56,63] name="b" value="a long replacement" name[56,57] value[59,62]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ENTITY e "a long replacement">]><d a="a long replacement" b='&e;'/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ENTITY e "a long replacement">]><d a=&e; b='&e;'/>
```
