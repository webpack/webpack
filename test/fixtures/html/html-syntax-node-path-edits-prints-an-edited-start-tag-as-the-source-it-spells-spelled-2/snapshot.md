## tokenizes: tokens

```
attr[6,8|10,18|9,10|18,19]" attr[22,27|29,30|28,29|30,31]" open[0,32|1,4] text[32,33] close[33,39|35,38] end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,39] name="div" name[1,4] content[32,33] startTag[0,32] endTag[33,39]
        attributes[0]: Attribute[6,19] name="id" value="z\"q" name[6,8] value[10,18]
        attributes[1]: Attribute[22,31] name="class" value="b" name[22,27] value[29,30]
        childNodes: Text[32,33] value="x"
```

## parses: errors

```
warning[0,32]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div id="z&quot;q" class="b">x</div>
```

## prints {"mode":"minify"}: code

```
<div id='z"q' class=b>x</div>
```

## prints {"mode":"copy"}: code

```
<div  id="z&quot;q"   class="b">x</div>
```
