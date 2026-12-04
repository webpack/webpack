## tokenizes: tokens

```
open[0,11|1,10] text[11,56] end=56
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,56] name="plaintext" name[1,10] content[11,56] startTag[0,11]
        childNodes: Text[11,56] value="&amp;<p class=x><xmp><head><math/>\n</option>\n"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[56,56]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<plaintext>&amp;<p class=x><xmp><head><math/>
</option>

```

## prints {"mode":"beautify","fragmentContext":"svg path"}: code

```
<plaintext>&amp;<p class=x><xmp><head><math/>
</option>

```

## prints {"mode":"minify","fragmentContext":"svg path"}: code

```
<plaintext>&amp;<p class=x><xmp><head><math/>
</option>

```

## parses {"options":{"fragmentContext":"svg path","scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,16] name="plaintext" svg name[1,10] content[11,16] startTag[0,11]
      childNodes: Text[11,16] value="&"
    childNodes[1]: Element[16,27] name="p" name[17,18] content[27,27] startTag[16,27]
      attributes: Attribute[19,26] name="class" value="x" name[19,24] value[25,26]
    childNodes[2]: Element[27,56] name="xmp" name[28,31] content[32,56] startTag[27,32]
      childNodes: Text[32,56] value="<head><math/>\n</option>\n"
```

## parses {"options":{"fragmentContext":"svg path","scripting":true}}: errors

```
warning[16,27]:unexpected-html-element-in-foreign-content warning[56,56]:expected-named-closing-tag-but-got-eof
```
