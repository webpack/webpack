## tokenizes: tokens

```
comment[0,40|4,37|0,4]<!-- open[40,46|41,45] text[46,47] close[47,54|49,53] end=54
```

## parses: tree

```
Document[0,54]
  childNodes[0]: Comment[0,40] value="[if IE]><p class=a>a</p><![endif]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[40,54] name="span" name[41,45] content[46,47] startTag[40,46] endTag[47,54]
        childNodes: Text[46,47] value="b"
```

## parses: errors

```
warning[40,46]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<!--[if IE]><p class="a">a</p><![endif]--><span>b</span>
```

## prints {"mode":"minify"}: code

```
<!--[if IE]><p class=a>a</p><![endif]--><span>b</span>
```

## prints {"mode":"copy"}: code

```
<!--[if IE]><p class=a>a</p><![endif]--><span>b</span>
```
