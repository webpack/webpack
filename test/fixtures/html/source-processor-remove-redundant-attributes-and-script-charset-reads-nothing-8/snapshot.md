## tokenizes: tokens

```
warning[2,3]:invalid-first-character-of-tag-name comment[0,5|2,4|0,2]</ attr[11,18|20,25|19,20|25,26]" open[5,27|6,10] end=27
```

## parses: tree

```
Document[0,27]
  childNodes[0]: Comment[0,5] value=" x"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[5,27] name="meta" selfClosing name[6,10] content[27,27] startTag[5,27]
        attributes: Attribute[11,26] name="charset" value="utf-8" name[11,18] value[20,25]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[2,3]:invalid-first-character-of-tag-name warning[5,27]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
</ x><meta charset="utf-8" />
```

## prints {"mode":"minify"}: code

```
<meta charset=utf-8>
```

## prints {"mode":"copy"}: code

```
</ x><meta charset="utf-8">
```

## parses {"entry":"declaresUtf8"}: answer

```
true
```
