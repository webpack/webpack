## tokenizes: tokens

```
attr[3,9|11,14|10,11|14,15]" open[0,16|1,2] text[16,17] close[17,21|19,20] end=21
```

## parses: tree

```
Document[0,21]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,21] name="p" name[1,2] content[16,17] startTag[0,16] endTag[17,21]
        attributes: Attribute[3,15] name="data-x" value="a\rb" name[3,9] value[11,14]
        childNodes: Text[16,17] value="t"
```

## parses: errors

```
warning[0,16]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p
  data-x="a\rb"
  >t</p
>
```

## prints {"mode":"minify"}: code

```
<p data-x="a\rb">t
```

## prints {"mode":"copy"}: code

```
<p data-x="a\rb">t</p>
```
