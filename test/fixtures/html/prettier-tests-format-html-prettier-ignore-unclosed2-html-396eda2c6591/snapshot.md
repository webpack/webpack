## tokenizes: tokens

```
comment[0,24|4,21|0,4]<!-- text[24,25] open[25,28|26,27] text[28,44] open[44,49|45,48] text[49,50] end=50
```

## parses: tree

```
Document[0,50]
  childNodes[0]: Comment[0,24] value=" prettier-ignore "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[25,44] name="p" name[26,27] content[28,44] startTag[25,28]
        childNodes: Text[28,44] value="\n# Hello world!\n"
      childNodes[1]: Element[44,50] name="div" name[45,48] content[49,50] startTag[44,49]
        childNodes: Text[49,50] value="\n"
```

## parses: errors

```
warning[25,28]:expected-doctype-but-got-start-tag warning[50,50]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- prettier-ignore -->
<p>
# Hello world!
</p><div>
</div>
```

## prints {"mode":"minify"}: code

```
<p>
# Hello world!
<div>
</div>
```

## prints {"mode":"copy"}: code

```
<!-- prettier-ignore -->
<p>
# Hello world!
<div>

```
