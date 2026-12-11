## tokenizes: tokens

```
attr[5,10|-1,-1] attr[11,14|-1,-1] attr[15,16|-1,-1] attr[17,19|-1,-1] warning[20,21]:unexpected-solidus-in-tag attr[20,24|-1,-1] attr[25,26|-1,-1] open[0,27|1,4] close[27,33|29,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="div" name[1,4] content[27,27] startTag[0,27] endTag[27,33]
        attributes[0]: Attribute[5,10] name="{{#if" name[5,10]
        attributes[1]: Attribute[11,14] name="x}}" name[11,14]
        attributes[2]: Attribute[15,16] name="a" name[15,16]
        attributes[3]: Attribute[17,19] name="{{" name[17,19]
        attributes[4]: Attribute[20,24] name="if}}" name[20,24]
```

## parses: errors

```
warning[20,21]:unexpected-solidus-in-tag warning[0,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div {{#if x}} a {{/if}} a></div>
```
