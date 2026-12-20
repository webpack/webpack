## tokenizes: tokens

```
attr[3,7|9,10|8,9|10,11]" warning[11,12]:missing-whitespace-between-attributes attr[11,16|-1,-1] attr[17,20|-1,-1] attr[21,27|29,35|28,29|35,36]" warning[36,37]:missing-whitespace-between-attributes attr[36,38|-1,-1] warning[39,40]:unexpected-solidus-in-tag attr[39,43|-1,-1] open[0,44|1,2] text[44,45] close[45,49|47,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="a" name[1,2] content[44,45] startTag[0,44] endTag[45,49]
        attributes[0]: Attribute[3,11] name="href" value="x" name[3,7] value[9,10]
        attributes[1]: Attribute[11,16] name="{{#if" name[11,16]
        attributes[2]: Attribute[17,20] name="y}}" name[17,20]
        attributes[3]: Attribute[21,36] name="target" value="_blank" name[21,27] value[29,35]
        attributes[4]: Attribute[36,38] name="{{" name[36,38]
        attributes[5]: Attribute[39,43] name="if}}" name[39,43]
        childNodes: Text[44,45] value="t"
```

## parses: errors

```
warning[11,12]:missing-whitespace-between-attributes warning[36,37]:missing-whitespace-between-attributes warning[39,40]:unexpected-solidus-in-tag warning[0,44]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="x"{{#if y}} target="_blank"{{/if}}>t</a>
```

## prints {"mode":"minify"}: code

```
<a href=x {{#if y}} target=_blank {{/if}}>t</a>
```

## prints {"mode":"minify","sortAttributes":true}: code

```
<a href=x {{#if y}} target=_blank {{/if}}>t</a>
```
