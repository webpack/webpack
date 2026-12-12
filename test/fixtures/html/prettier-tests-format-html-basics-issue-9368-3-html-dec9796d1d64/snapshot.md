## tokenizes: tokens

```
text[0,7] open[7,15|8,14] text[15,18] close[18,27|20,26] text[27,34] open[34,42|35,41] text[42,46] close[46,55|48,54] text[55,62] end=62
```

## parses: tree

```
Document[0,62]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[0,7] value="a track"
      childNodes[1]: Element[7,27] name="strong" name[8,14] content[15,18] startTag[7,15] endTag[18,27]
        childNodes: Text[15,18] value="pad"
      childNodes[2]: Text[27,34] value=", or a "
      childNodes[3]: Element[34,55] name="strong" name[35,41] content[42,46] startTag[34,42] endTag[46,55]
        childNodes: Text[42,46] value="gyro"
      childNodes[4]: Text[55,62] value="scope.\n"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-chars
```

## prints {"mode":"beautify"}: code

```
a track<strong>pad</strong>, or a <strong>gyro</strong>scope.

```
