## tokenizes: tokens

```
attr[3,8|9,10] open[0,11|1,2] open[11,15|12,14] open[15,20|16,19] text[20,55] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,15] name="p" name[1,2] content[11,15] startTag[0,11]
        attributes: Attribute[3,10] name="class" value="x" name[3,8] value[9,10]
        childNodes: Element[11,15] name="mo" name[12,14] content[15,15] startTag[11,15]
      childNodes[1]: Element[15,55] name="xmp" name[16,19] content[20,55] startTag[15,20]
        childNodes: Text[20,55] value="<input></i></caption>&amp;<listing>"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[15,20]:unexpected-end-tag warning[55,55]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p class="x"><mo></mo></p><xmp><input></i></caption>&amp;<listing></xmp>
```

## prints {"mode":"beautify","fragmentContext":"svg path"}: code

```
<p class="x"><mo><xmp><input></i></caption>&amp;<listing>
```

## prints {"mode":"minify","fragmentContext":"svg path"}: code

```
<p class=x><mo><xmp><input></i></caption>&amp;<listing>
```

## parses {"options":{"fragmentContext":"svg path","scripting":true}}: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,15] name="p" name[1,2] content[11,15] startTag[0,11]
      attributes: Attribute[3,10] name="class" value="x" name[3,8] value[9,10]
      childNodes: Element[11,15] name="mo" name[12,14] content[15,15] startTag[11,15]
    childNodes[1]: Element[15,55] name="xmp" name[16,19] content[20,55] startTag[15,20]
      childNodes: Text[20,55] value="<input></i></caption>&amp;<listing>"
```

## parses {"options":{"fragmentContext":"svg path","scripting":true}}: errors

```
warning[0,11]:unexpected-html-element-in-foreign-content warning[15,20]:unexpected-end-tag warning[55,55]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"copy"}: code

```
<p class=x><mo><xmp><input></i></caption>&amp;<listing>
```

## prints {"mode":"minify"}: code

```
<p class=x><mo></mo></p><xmp><input></i></caption>&amp;<listing></xmp>
```
