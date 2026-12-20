## tokenizes: tokens

```
enter:paragraph[0,70] enter:chunk-text[0,69] enter:data[0,69] exit:data[0,69] exit:chunk-text[0,69] exit:paragraph[0,70] end=70
```

## parses: tree

```
Root[0,70]
  children: Paragraph[0,70]
    children[0]: Text[0,13] value="| abc | def |"
    children[1]: Text[13,14] value="\n"
    children[2]: Text[14,27] value="| --- | --- |"
    children[3]: Text[27,28] value="\n"
    children[4]: Text[28,35] value="| bar |"
    children[5]: Text[35,36] value="\n"
    children[6]: Text[36,55] value="| bar | baz | boo |"
    children[7]: Text[55,56] value="\n"
    children[8]: Text[57,69] value="foo\tbaz\t\tbim"
```

## prints {"mode":"beautify"}: code

```
| abc | def |
| --- | --- |
| bar |
| bar | baz | boo |
foo	baz		bim
```

## prints {"mode":"copy"}: code

```
| abc | def |
| --- | --- |
| bar |
| bar | baz | boo |
	foo	baz		bim

```
