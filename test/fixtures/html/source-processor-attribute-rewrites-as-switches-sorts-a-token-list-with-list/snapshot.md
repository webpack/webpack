## tokenizes: tokens

```
attr[3,8|10,15|9,10|15,16]" open[0,17|1,2] text[17,18] close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="p" name[1,2] content[17,18] startTag[0,17] endTag[18,22]
        attributes: Attribute[3,16] name="class" value="b a c" name[3,8] value[10,15]
        childNodes: Text[17,18] value="x"
```

## parses: errors

```
warning[0,17]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p class="b a c">x</p>
```

## prints {"mode":"minify"}: code

```
<p class="b a c">x
```

## prints {"mode":"minify","sortTokenLists":true,"transforms":{"normalizeListAttributes":false}}: code

```
<p class="a b c">x
```

## prints {"mode":"minify","transforms":{"normalizeListAttributes":false}}: code

```
<p class="b a c">x
```
