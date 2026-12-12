## tokenizes: tokens

```
open[0,3|1,2] text[3,4] doctype[4,16|14,15|-1,-1|-1,-1|-1,-1] text[16,17] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,17] name="a" name[1,2] content[3,17] startTag[0,3]
    childNodes[0]: Text[3,4] value="&"
    childNodes[1]: Doctype[4,16] name="a"
    childNodes[2]: Text[16,17] value=">"
```

## prints {"mode":"beautify"}: code

```
<a>&<!DOCTYPE a>></a>
```

## prints {"mode":"minify"}: code

```
<a>&amp;<!DOCTYPE a>></a>
```

## prints {"mode":"copy"}: code

```
<a>&<!DOCTYPE a>>
```
