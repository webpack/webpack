## tokenizes: tokens

```
open[0,3|1,2] open[3,11|4,10] close[11,15|13,14] text[15,16] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="p" name[1,2] content[3,16] startTag[0,3]
        childNodes: Element[3,16] name="select" name[4,10] content[11,16] startTag[3,11]
          childNodes[0]: Element[11,15] name="p" name[12,14] content[15,11] endTag[11,15]
          childNodes[1]: Text[15,16] value="a"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[11,15]:unexpected-end-tag warning[16,16]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<p><select><p></p>a</select></p>
```

## prints {"mode":"minify"}: code

```
<p><select><p></p>a</select>
```

## prints {"mode":"copy"}: code

```
<p><select></p>a
```
