## tokenizes: tokens

```
open[0,6|1,4|4,5]/ warning[11,12]:invalid-first-character-of-tag-name warning[12,13]:invalid-first-character-of-tag-name warning[13,14]:invalid-first-character-of-tag-name warning[14,15]:invalid-first-character-of-tag-name text[6,19] comment[19,27|23,24|19,23]<!-- warning[30,30]:eof-before-tag-name text[27,30] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="boo" name[1,4] content[6,30] startTag[0,6]
        childNodes[0]: Text[6,19] value="hay\n<<<<>foo\n"
        childNodes[1]: Comment[19,27] value=" "
        childNodes[2]: Text[27,30] value=">><"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[0,6]:non-void-html-element-start-tag-with-trailing-solidus warning[11,12]:invalid-first-character-of-tag-name warning[12,13]:invalid-first-character-of-tag-name warning[13,14]:invalid-first-character-of-tag-name warning[14,15]:invalid-first-character-of-tag-name warning[30,30]:eof-before-tag-name warning[30,30]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<boo />hay
<<<<>foo
<!-- -->&gt;&gt;&lt;</boo>
```

## prints {"mode":"minify"}: code

```
<boo>hay
<<<<>foo
>><</boo>
```

## prints {"mode":"copy"}: code

```
<boo/>hay
<<<<>foo
<!-- -->>><
```
