## tokenizes: tokens

```
comment[0,10|4,7|0,4]<!-- text[10,11] comment[11,32|13,30|11,13]<? text[32,33] attr[38,43|45,71|44,45|71,72]" open[33,74|34,37|72,73]/ text[74,75] end=75
```

## parses: tree

```
Document[0,75]
  childNodes[0]: Comment[0,10] value=" c "
  childNodes[1]: ProcessingInstruction[11,32] name="xml" value="version=\"1.0\""
  childNodes[2]: Element[33,74] name="svg" selfClosing name[34,37] content[74,74] startTag[33,74]
    attributes: Attribute[38,72] name="xmlns" value="http://www.w3.org/2000/svg" name[38,43] value[45,71]
```

## prints {"mode":"beautify"}: code

```
<!-- c --><?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg"/>
```

## prints {"mode":"copy"}: code

```
<!-- c -->
<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg"/>

```
