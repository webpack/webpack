## tokenizes: tokens

```
open[0,5|1,4] warning[10,11]:invalid-first-character-of-tag-name warning[11,12]:invalid-first-character-of-tag-name warning[12,13]:invalid-first-character-of-tag-name warning[13,14]:invalid-first-character-of-tag-name text[5,24] close[24,30|26,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="boo" name[1,4] content[5,24] startTag[0,5] endTag[24,30]
        childNodes: Text[5,24] value="hay\n<<<<>foo\n>><"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[10,11]:invalid-first-character-of-tag-name warning[11,12]:invalid-first-character-of-tag-name warning[12,13]:invalid-first-character-of-tag-name warning[13,14]:invalid-first-character-of-tag-name
```

## prints {"mode":"beautify"}: code

```
<boo>hay
&lt;&lt;&lt;&lt;&gt;foo
&gt;&gt;&lt;</boo>
```

## prints {"mode":"minify"}: code

```
<boo>hay
<<<<>foo
>><</boo>
```

## prints {"mode":"copy"}: code

```
<boo>hay
<<<<>foo
>>&lt;</boo>
```
