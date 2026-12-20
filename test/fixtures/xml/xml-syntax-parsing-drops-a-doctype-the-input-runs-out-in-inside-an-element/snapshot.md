## tokenizes: tokens

```
open[0,3|1,2] doctype[3,31|13,14|-1,-1|-1,-1|16,31] end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,31] name="a" name[1,2] content[3,31] startTag[0,3]
```

## prints {"mode":"beautify"}: code

```
<a></a>
```

## prints {"mode":"minify"}: code

```
<a/>
```

## prints {"mode":"copy"}: code

```
<a><!DOCTYPE a [<!ENTITY e "x">
```
