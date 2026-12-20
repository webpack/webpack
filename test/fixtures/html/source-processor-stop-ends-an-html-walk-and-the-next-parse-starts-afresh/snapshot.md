## tokenizes: tokens

```
attr[6,10|11,13] open[0,14|1,5] open[14,17|15,16] text[17,18] close[18,22|20,21] open[22,25|23,24] text[25,26] close[26,30|28,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,14] name="base" selfClosing name[1,5] content[14,14] startTag[0,14]
        attributes: Attribute[6,13] name="href" value="/a" name[6,10] value[11,13]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[14,22] name="p" name[15,16] content[17,18] startTag[14,17] endTag[18,22]
        childNodes: Text[17,18] value="x"
      childNodes[1]: Element[22,30] name="i" name[23,24] content[25,26] startTag[22,25] endTag[26,30]
        childNodes: Text[25,26] value="y"
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<base href="/a" /><p>x</p><i>y</i>
```

## prints {"mode":"minify"}: code

```
<base href=/a><p>x</p><i>y</i>
```

## prints {"mode":"copy"}: code

```
<base href=/a><p>x</p><i>y</i>
```
