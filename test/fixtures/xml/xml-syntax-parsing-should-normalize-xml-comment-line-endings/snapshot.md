## tokenizes: tokens

```
open[0,6|1,5] comment[6,19|10,16|6,10]<!-- close[19,26|21,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,26] name="root" name[1,5] content[6,19] startTag[0,6] endTag[19,26]
    childNodes: Comment[6,19] value="a\nb\nc"
```

## prints {"mode":"beautify"}: code

```
"<root><!--a\r\nb\rc--></root>"
```

## prints {"mode":"minify"}: code

```
<root/>
```
