## tokenizes: tokens

```
attr[5,13|15,19|14,15|19,20]" open[0,21|1,4] text[21,22] close[22,28|24,27] end=28
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="div" name[1,4] content[21,22] startTag[0,21] endTag[22,28]
        attributes: Attribute[5,20] name="tabindex" value=" 03 " name[5,13] value[15,19]
        childNodes: Text[21,22] value="x"
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div tabindex=3>x</div>
```

## prints {"mode":"minify","transforms":{"normalizeNumericAttributes":false}}: code

```
<div tabindex=" 03 ">x</div>
```
