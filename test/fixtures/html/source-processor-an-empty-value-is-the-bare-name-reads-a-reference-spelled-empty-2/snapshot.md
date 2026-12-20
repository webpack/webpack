## tokenizes: tokens

```
attr[5,10|12,13|11,12|13,14]" open[0,15|1,4] text[15,16] close[16,22|18,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="div" name[1,4] content[15,16] startTag[0,15] endTag[16,22]
        attributes: Attribute[5,14] name="class" value=" " name[5,10] value[12,13]
        childNodes: Text[15,16] value="x"
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class=" ">x</div>
```

## prints {"mode":"minify"}: code

```
<div class>x</div>
```

## prints {"mode":"minify","removeEmptyAttributes":true}: code

```
<div>x</div>
```
