## tokenizes: tokens

```
open[0,3|1,2] warning[10,11]:unexpected-character-in-attribute-name attr[9,11|-1,-1] warning[12,13]:unexpected-solidus-in-tag attr[12,16|-1,-1] open[3,17|4,8] close[17,24|19,23] close[24,28|26,27] warning[35,36]:unexpected-character-in-attribute-name attr[34,36|-1,-1] attr[37,41|-1,-1] open[28,42|29,33] text[42,43] close[43,50|45,49] end=50
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,28] name="p" name[1,2] content[3,24] startTag[0,3] endTag[24,28]
        childNodes: Element[3,24] name="code" name[4,8] content[17,17] startTag[3,17] endTag[17,24]
          attributes[0]: Attribute[9,11] name="x<" name[9,11]
          attributes[1]: Attribute[12,16] name="code" name[12,16]
      childNodes[1]: Element[28,50] name="code" name[29,33] content[42,43] startTag[28,42] endTag[43,50]
        attributes[0]: Attribute[34,36] name="x<" name[34,36]
        attributes[1]: Attribute[37,41] name="code" name[37,41]
        childNodes: Text[42,43] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-character-in-attribute-name warning[12,13]:unexpected-solidus-in-tag warning[35,36]:unexpected-character-in-attribute-name
```

## prints {"mode":"minify"}: code

```
<p><code x</code></code></p><code x< code>
</code>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,28] name="p" name[1,2] content[3,24] startTag[0,3] endTag[24,28]
        childNodes: Element[3,24] name="code" name[4,8] content[17,17] startTag[3,17] endTag[17,24]
          attributes[0]: Attribute[9,11] name="x<" name[9,11]
          attributes[1]: Attribute[12,16] name="code" name[12,16]
      childNodes[1]: Element[28,50] name="code" name[29,33] content[42,43] startTag[28,42] endTag[43,50]
        attributes[0]: Attribute[34,36] name="x<" name[34,36]
        attributes[1]: Attribute[37,41] name="code" name[37,41]
        childNodes: Text[42,43] value="\n"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-character-in-attribute-name warning[12,13]:unexpected-solidus-in-tag warning[35,36]:unexpected-character-in-attribute-name
```
