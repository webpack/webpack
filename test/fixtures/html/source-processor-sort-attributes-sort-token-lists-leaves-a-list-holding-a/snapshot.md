## tokenizes: tokens

```
attr[5,10|12,52|11,12|52,53]" open[0,54|1,4] text[54,55] close[55,61|57,60] end=61
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,61] name="div" name[1,4] content[54,55] startTag[0,54] endTag[55,61]
        attributes: Attribute[5,53] name="class" value="btn{% if active %} btn-active{% endif %}" name[5,10] value[12,52]
        childNodes: Text[54,55] value="x"
```

## parses: errors

```
warning[0,54]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div class="btn{% if active %} btn-active{% endif %}">x</div>
```

## prints {"mode":"minify","sortTokenLists":true}: code

```
<div class="btn{% if active %} btn-active{% endif %}">x</div>
```
