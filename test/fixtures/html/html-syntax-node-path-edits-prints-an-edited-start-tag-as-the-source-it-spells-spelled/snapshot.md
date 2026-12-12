## tokenizes: tokens

```
attr[10,12|14,15|13,14|15,16]' attr[19,24|26,27|25,26|27,28]" open[0,29|1,8] text[29,30] close[30,40|32,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,40] name="section" name[1,8] content[29,30] startTag[0,29] endTag[30,40]
        attributes[0]: Attribute[10,16] name="id" value="a" name[10,12] value[14,15]
        attributes[1]: Attribute[19,28] name="class" value="b" name[19,24] value[26,27]
        childNodes: Text[29,30] value="x"
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<section id='a' class="b">x</section>
```

## prints {"mode":"minify"}: code

```
<section id=a class=b>x</section>
```

## prints {"mode":"copy"}: code

```
<section  id='a'   class="b">x</section>
```
