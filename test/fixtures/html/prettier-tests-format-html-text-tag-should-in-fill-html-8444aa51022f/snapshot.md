## tokenizes: tokens

```
open[0,26|1,25] text[26,101] close[101,128|103,127] text[128,129] comment[129,179|133,176|129,133]<!-- text[179,180] end=180
```

## parses: tree

```
Document[0,180]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,128] name="a-long-long-long-element" name[1,25] content[26,101] startTag[0,26] endTag[101,128]
        childNodes: Text[26,101] value="foo bar foo bar\n  foo bar foo bar foo bar foo bar foo bar\n  foo bar foo bar"
      childNodes[1]: Text[128,129] value="\n"
      childNodes[2]: Comment[129,179] value=" The end tag should stay in 80 print width "
      childNodes[3]: Text[179,180] value="\n"
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a-long-long-long-element>foo bar foo bar
  foo bar foo bar foo bar foo bar foo bar
  foo bar foo bar</a-long-long-long-element>
<!-- The end tag should stay in 80 print width -->

```

## prints {"mode":"minify"}: code

```
<a-long-long-long-element>foo bar foo bar
  foo bar foo bar foo bar foo bar foo bar
  foo bar foo bar</a-long-long-long-element>


```
