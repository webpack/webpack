## tokenizes: tokens

```
open[0,3|1,2] warning[10,11]:unexpected-character-in-attribute-name attr[9,11|-1,-1] warning[12,13]:unexpected-solidus-in-tag attr[12,16|-1,-1] open[3,17|4,8] close[17,21|19,20] text[21,22] end=22
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,21] name="p" name[1,2] content[3,17] startTag[0,3] endTag[17,21]
        childNodes: Element[3,17] name="code" name[4,8] content[17,10] startTag[3,17] endTag[10,17]
          attributes[0]: Attribute[9,11] name="x<" name[9,11]
          attributes[1]: Attribute[12,16] name="code" name[12,16]
      childNodes[1]: Element[0,0] name="code"
        attributes[0]: Attribute[-1,-1] name="x<"
        attributes[1]: Attribute[-1,-1] name="code"
        childNodes: Text[21,22] value="\n"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-character-in-attribute-name warning[12,13]:unexpected-solidus-in-tag warning[17,21]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<p><code x</code></code></p><code x< code>
</code>
```

## prints {"mode":"beautify"}: code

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
      childNodes[0]: Element[0,21] name="p" name[1,2] content[3,17] startTag[0,3] endTag[17,21]
        childNodes: Element[3,17] name="code" name[4,8] content[17,10] startTag[3,17] endTag[10,17]
          attributes[0]: Attribute[9,11] name="x<" name[9,11]
          attributes[1]: Attribute[12,16] name="code" name[12,16]
      childNodes[1]: Element[0,0] name="code"
        attributes[0]: Attribute[-1,-1] name="x<"
        attributes[1]: Attribute[-1,-1] name="code"
        childNodes: Text[21,22] value="\n"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[10,11]:unexpected-character-in-attribute-name warning[12,13]:unexpected-solidus-in-tag warning[17,21]:unexpected-end-tag warning[22,22]:expected-closing-tag-but-got-eof
```
