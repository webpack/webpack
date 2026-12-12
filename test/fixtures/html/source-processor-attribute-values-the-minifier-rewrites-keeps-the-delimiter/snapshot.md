## tokenizes: tokens

```
attr[3,8|10,18|9,10|18,19]' open[0,20|1,2] text[20,21] attr[24,29|31,34|30,31|34,35]' attr[36,41|43,46|42,43|46,47]' open[21,48|22,23] text[48,49] attr[52,57|59,64|58,59|64,65]" open[49,66|50,51] text[66,67] end=67
```

## parses: tree

```
Document[0,67]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,21] name="p" name[1,2] content[20,21] startTag[0,20]
        attributes: Attribute[3,19] name="class" value="  a  b  " name[3,8] value[10,18]
        childNodes: Text[20,21] value="x"
      childNodes[1]: Element[21,49] name="p" name[22,23] content[48,49] startTag[21,48]
        attributes[0]: Attribute[24,35] name="title" value="a\"b" name[24,29] value[31,34]
        attributes[1]: Attribute[36,47] name="class" value=" c " name[36,41] value[43,46]
        childNodes: Text[48,49] value="y"
      childNodes[2]: Element[49,67] name="p" name[50,51] content[66,67] startTag[49,66]
        attributes: Attribute[52,65] name="class" value=" d'e " name[52,57] value[59,64]
        childNodes: Text[66,67] value="z"
```

## parses: errors

```
warning[0,20]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p class='  a  b  '>x</p><p title='a"b' class=' c '>y</p><p class=" d'e ">z</p>
```

## prints {"mode":"minify"}: code

```
<p class="a b">x<p title='a"b' class=c>y<p class="d'e">z
```

## prints {"mode":"minify","transforms":{"normalizeAttributeQuotes":false}}: code

```
<p class='a b'>x<p title='a"b' class='c'>y<p class="d'e">z
```

## prints {"mode":"copy"}: code

```
<p class='  a  b  '>x<p title='a"b' class=' c '>y<p class=" d'e ">z
```
