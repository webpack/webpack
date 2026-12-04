## tokenizes: tokens

```
attr[3,7|9,15|8,9|15,16]" open[0,17|1,2] text[17,18] close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="a" name[1,2] content[17,18] startTag[0,17] endTag[18,22]
        attributes: Attribute[3,16] name="href" value="  /a  " name[3,7] value[9,15]
        childNodes: Text[17,18] value="x"
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<a href=/a>x</a>
```

## prints {"mode":"minify","transforms":{"normalizeUrlAttributes":false}}: code

```
<a href="  /a  ">x</a>
```
