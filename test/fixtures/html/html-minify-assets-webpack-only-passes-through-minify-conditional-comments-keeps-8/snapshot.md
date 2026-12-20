## tokenizes: tokens

```
comment[0,44|4,41|0,4]<!-- open[44,50|45,49] text[50,51] close[51,58|53,57] end=58
```

## parses: tree

```
Document[0,58]
  childNodes[0]: Comment[0,44] value="[if IE]><p  class=\"a\" >a</p><![endif]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[44,58] name="span" name[45,49] content[50,51] startTag[44,50] endTag[51,58]
        childNodes: Text[50,51] value="b"
```

## parses: errors

```
warning[44,50]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!--[if IE]><p class="a">a</p><![endif]--><span>b</span>
```

## prints {"mode":"minify"}: code

```
<!--[if IE]><p  class="a" >a</p><![endif]--><span>b</span>
```

## prints {"mode":"copy"}: code

```
<!--[if IE]><p  class="a" >a</p><![endif]--><span>b</span>
```
