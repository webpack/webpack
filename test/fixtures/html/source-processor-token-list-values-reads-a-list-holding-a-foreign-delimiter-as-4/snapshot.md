## tokenizes: tokens

```
attr[5,10|12,28|11,12|28,29]" open[0,30|1,4] text[30,31] close[31,37|33,36] end=37
```

## parses: tree

```
Document[0,37]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,37] name="div" name[1,4] content[30,31] startTag[0,30] endTag[31,37]
        attributes: Attribute[5,29] name="class" value="btn{%  if  x  %}" name[5,10] value[12,28]
        childNodes: Text[30,31] value="y"
```

## parses: errors

```
warning[0,30]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="btn{%  if  x  %}">y</div>
```

## prints {"mode":"minify"}: code

```
<div class="btn{% if x %}">y</div>
```
