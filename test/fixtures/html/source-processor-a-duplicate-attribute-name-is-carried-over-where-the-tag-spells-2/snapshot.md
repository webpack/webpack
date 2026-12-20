## tokenizes: tokens

```
attr[5,10|-1,-1] attr[11,14|-1,-1] attr[15,21|22,23] attr[24,26|-1,-1] warning[27,28]:unexpected-solidus-in-tag attr[27,31|-1,-1] attr[32,38|39,40] open[0,41|1,4] close[41,47|43,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="div" name[1,4] content[41,41] startTag[0,41] endTag[41,47]
        attributes[0]: Attribute[5,10] name="{{#if" name[5,10]
        attributes[1]: Attribute[11,14] name="x}}" name[11,14]
        attributes[2]: Attribute[15,23] name="data-a" value="1" name[15,21] value[22,23]
        attributes[3]: Attribute[24,26] name="{{" name[24,26]
        attributes[4]: Attribute[27,31] name="if}}" name[27,31]
```

## parses: errors

```
warning[27,28]:unexpected-solidus-in-tag warning[0,41]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div {{#if x}} data-a=1 {{/if}} data-a=2></div>
```
