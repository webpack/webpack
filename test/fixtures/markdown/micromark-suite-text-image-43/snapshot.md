## tokenizes: tokens

```
enter:paragraph[0,37] enter:chunk-text[0,36] enter:data[0,36] exit:data[0,36] exit:chunk-text[0,36] exit:paragraph[0,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,58] enter:chunk-text[38,58] enter:data[38,39] exit:data[38,39] enter:data[39,44] exit:data[39,44] enter:emphasis[44,49] enter:attention-sequence[44,45] exit:attention-sequence[44,45] enter:chunk-text[45,48] enter:data[45,48] exit:data[45,48] exit:chunk-text[45,48] enter:attention-sequence[48,49] exit:attention-sequence[48,49] exit:emphasis[44,49] enter:data[49,50] exit:data[49,50] enter:data[50,58] exit:data[50,58] exit:chunk-text[38,58] exit:paragraph[38,58] end=58
```

## parses: tree

```
Root[0,58]
  children[0]: Definition[0,37] name="foobar" value="FOOBAR" url[10,19] title[21,35]
  children[1]: Paragraph[38,58]
    children: ImageReference[38,58] name="foobar" value="foobar"
      children[0]: Text[40,44] value="foo "
      children[1]: Emphasis[44,49]
        children: Text[45,48] value="bar"
```

## prints {"mode":"beautify"}: code

```
[FOOBAR]: train.jpg "train &amp; tracks"

![foo *bar*][foobar]
```

## prints {"mode":"copy"}: code

```
[FOOBAR]: train.jpg "train & tracks"

![foo *bar*][foobar]
```
