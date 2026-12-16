## tokenizes: tokens

```
open[0,8|1,7] open[8,12|9,11] open[12,16|13,15] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="select" name[1,7] content[8,16] startTag[0,8]
        childNodes[0]: Element[8,12] name="li" name[9,11] content[12,12] startTag[8,12]
        childNodes[1]: Element[12,16] name="hr" selfClosing name[13,15] content[16,16] startTag[12,16]
```

## parses: errors

```
warning[0,8]:expected-doctype-but-got-start-tag warning[16,16]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<select><li></li><hr /></select>
```

## prints {"mode":"copy"}: code

```
<select><li><hr>
```

## prints {"mode":"minify"}: code

```
<select><li></li><hr></select>
```
