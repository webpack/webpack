## tokenizes: tokens

```
warning[16,17]:unexpected-character-in-unquoted-attribute-value attr[3,8|9,18] open[0,19|1,2] text[19,20] end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,20] name="p" name[1,2] content[19,20] startTag[0,19]
        attributes: Attribute[3,18] name="title" value="a&b=c" name[3,8] value[9,18]
        childNodes: Text[19,20] value="t"
```

## parses: errors

```
warning[16,17]:unexpected-character-in-unquoted-attribute-value warning[0,19]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p title=a&amp;b=c>t</p>
```

## prints {"mode":"minify"}: code

```
<p title="a&b=c">t
```

## prints {"mode":"copy"}: code

```
<p title=a&amp;b=c>t
```
