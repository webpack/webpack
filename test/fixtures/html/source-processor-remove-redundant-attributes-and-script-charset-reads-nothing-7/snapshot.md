## tokenizes: tokens

```
warning[4,5]:abrupt-closing-of-empty-comment comment[0,5|4,4|0,4]<!-- text[5,6] attr[12,19|21,26|20,21|26,27]" open[6,28|7,11] end=28
```

## parses: tree

```
Document[0,28]
  childNodes[0]: Comment[0,5]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[5,6] value="x"
      childNodes[1]: Element[6,28] name="meta" selfClosing name[7,11] content[28,28] startTag[6,28]
        attributes: Attribute[12,27] name="charset" value="utf-8" name[12,19] value[21,26]
```

## parses: errors

```
warning[4,5]:abrupt-closing-of-empty-comment warning[5,6]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
<!-->x<meta charset="utf-8" />
```

## prints {"mode":"minify"}: code

```
x<meta charset=utf-8>
```

## prints {"mode":"copy"}: code

```
<!-->x<meta charset="utf-8">
```

## parses {"entry":"declaresUtf8"}: answer

```
true
```
