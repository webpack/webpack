## tokenizes: tokens

```
attr[3,8|10,13|9,10|13,14]" open[0,15|1,2] text[15,16] close[16,20|18,19] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="p" name[1,2] content[15,16] startTag[0,15] endTag[16,20]
        attributes: Attribute[3,14] name="style" value=" ; " name[3,8] value[10,13]
        childNodes: Text[15,16] value="x"
```

## parses: errors

```
warning[0,15]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style=" ; ">x</p>
```

## prints {"mode":"minify"}: code

```
<p style=" ; ">x
```

## prints {"mode":"minify","mergeStyles":true,"renderEmbeddedSource":"builtin"}: code

```
<p style>x
```
