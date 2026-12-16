## tokenizes: tokens

```
attr[3,7|8,9] attr[10,14|16,25|15,16|25,26]" open[0,27|1,2] text[27,28] close[28,32|30,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,32] name="a" name[1,2] content[27,28] startTag[0,27] endTag[28,32]
        attributes[0]: Attribute[3,9] name="href" value="x" name[3,7] value[8,9]
        attributes[1]: Attribute[10,26] name="ping" value="/p1 \n /p2" name[10,14] value[16,25]
        childNodes: Text[27,28] value="l"
```

## parses: errors

```
warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="x" ping="/p1 /p2">l</a>
```

## prints {"mode":"minify"}: code

```
<a href=x ping="/p1 /p2">l</a>
```

## prints {"mode":"copy"}: code

```
<a href=x ping="/p1 
 /p2">l</a>
```
