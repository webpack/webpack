## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,5] exit:data[0,5] enter:data[5,10] exit:data[5,10] enter:data[10,16] exit:data[10,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,36] enter:chunk-text[18,35] enter:data[18,19] exit:data[18,19] enter:data[19,24] exit:data[19,24] enter:data[24,29] exit:data[24,29] enter:data[29,35] exit:data[29,35] exit:chunk-text[18,35] exit:paragraph[18,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,49] enter:chunk-text[37,48] enter:data[37,48] exit:data[37,48] exit:chunk-text[37,48] exit:paragraph[37,49] end=49
```

## parses: tree

```
Root[0,49]
  children[0]: Paragraph[0,17]
    children[0]: LinkReference[0,5] name="foo" value="foo"
      children: Text[1,4] value="foo"
    children[1]: Text[5,16] value="[bar [baz]]"
  children[1]: Paragraph[18,36]
    children[0]: ImageReference[18,24] name="foo" value="foo"
      children: Text[20,23] value="foo"
    children[1]: Text[24,35] value="[bar [baz]]"
  children[2]: Definition[37,49] name="foo" value="foo" url[44,48]
```

## prints {"mode":"beautify"}: code

```
[foo][bar [baz]]

![foo][bar [baz]]

[foo]: /url
```

## prints {"mode":"copy"}: code

```
[foo][bar [baz]]

![foo][bar [baz]]

[foo]: /url

```
