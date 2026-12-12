## tokenizes: tokens

```
attr[5,7|9,10|8,9|10,11]" attr[12,14|16,17|15,16|17,18]" attr[19,21|23,24|22,23|24,25]" open[0,26|1,4] text[26,27] close[27,33|29,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="div" name[1,4] content[26,27] startTag[0,26] endTag[27,33]
        attributes[0]: Attribute[5,11] name="zz" value="1" name[5,7] value[9,10]
        attributes[1]: Attribute[12,18] name="aa" value="2" name[12,14] value[16,17]
        attributes[2]: Attribute[19,25] name="mm" value="3" name[19,21] value[23,24]
        childNodes: Text[26,27] value="x"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div zz="1" aa="2" mm="3">x</div>
```

## prints {"mode":"minify"}: code

```
<div zz=1 aa=2 mm=3>x</div>
```

## prints {"mode":"minify","sortAttributes":true}: code

```
<div aa=2 mm=3 zz=1>x</div>
```
