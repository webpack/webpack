## tokenizes: tokens

```
open[0,4|1,3] text[4,5] open[5,14|6,13] open[14,18|15,17] text[18,19] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="li" name[1,3] content[4,19] startTag[0,4]
        childNodes[0]: Text[4,5] value="a"
        childNodes[1]: Element[5,19] name="section" name[6,13] content[14,19] startTag[5,14]
          childNodes: Element[14,19] name="li" name[15,17] content[18,19] startTag[14,18]
            childNodes: Text[18,19] value="b"
```

## parses: errors

```
warning[0,4]:expected-doctype-but-got-start-tag warning[19,19]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<li>a<section><li>b</li></section></li>
```

## prints {"mode":"minify"}: code

```
<li>a<section><li>b</section>
```

## prints {"mode":"copy"}: code

```
<li>a<section><li>b
```
