## tokenizes: tokens

```
attr[6,11|13,15|12,13|15,16]" open[0,17|1,5] end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,17] name="html" name[1,5] content[17,17] startTag[0,17]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
    attributes: Attribute[6,16] name="class" value="ie" name[6,11] value[13,15]
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<html class="ie"></html>
```

## prints {"mode":"minify"}: code

```
<html class=ie></html>
```

## prints {"mode":"copy"}: code

```
<html class="ie">
```
