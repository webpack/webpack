## tokenizes: tokens

```
comment[0,24|4,21|0,4]<!-- text[24,25] open[25,30|26,29] text[30,46] open[46,52|47,51] text[52,53] end=53
```

## parses: tree

```
Document[0,53]
  childNodes[0]: Comment[0,24] value=" prettier-ignore "
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[25,53] name="div" name[26,29] content[30,53] startTag[25,30]
        childNodes[0]: Text[30,46] value="\n# Hello world!\n"
        childNodes[1]: Element[46,53] name="span" name[47,51] content[52,53] startTag[46,52]
          childNodes: Text[52,53] value="\n"
```

## parses: errors

```
warning[25,30]:expected-doctype-but-got-start-tag warning[53,53]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!-- prettier-ignore -->
<div>
# Hello world!
<span>
</span></div>
```

## prints {"mode":"minify"}: code

```
<div>
# Hello world!
<span>
</span></div>
```

## prints {"mode":"copy"}: code

```
<!-- prettier-ignore -->
<div>
# Hello world!
<span>

```
