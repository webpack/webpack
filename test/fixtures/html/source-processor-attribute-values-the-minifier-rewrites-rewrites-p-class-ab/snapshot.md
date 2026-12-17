## tokenizes: tokens

```
attr[3,8|10,94|9,10|94,95]' open[0,96|1,2] text[96,97] end=97
```

## parses: tree

```
Document[0,97]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,97] name="p" name[1,2] content[96,97] startTag[0,96]
        attributes: Attribute[3,95] name="class" value="ab axxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxb abcb axxb abcb" name[3,8] value[10,94]
        childNodes: Text[96,97] value="t"
```

## parses: errors

```
warning[0,96]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p
  class="ab axxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxb abcb axxb abcb"
  >t</p
>
```

## prints {"mode":"minify"}: code

```
<p class="ab axxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxb abcb axxb">t
```

## prints {"mode":"copy"}: code

```
<p class='ab axxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxb abcb axxb abcb'>t
```
