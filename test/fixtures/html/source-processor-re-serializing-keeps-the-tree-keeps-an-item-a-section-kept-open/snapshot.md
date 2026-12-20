## tokenizes: tokens

```
open[0,4|1,3] open[4,8|5,7] open[8,17|9,16] open[17,21|18,20] text[21,22] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="ul" name[1,3] content[4,22] startTag[0,4]
        childNodes: Element[4,22] name="li" name[5,7] content[8,22] startTag[4,8]
          childNodes: Element[8,22] name="section" name[9,16] content[17,22] startTag[8,17]
            childNodes: Element[17,22] name="li" name[18,20] content[21,22] startTag[17,21]
              childNodes: Text[21,22] value="x"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<ul><li><section><li>x</li></section></li></ul>
```

## prints {"mode":"minify"}: code

```
<ul><li><section><li>x</section></ul>
```

## prints {"mode":"copy"}: code

```
<ul><li><section><li>x
```
