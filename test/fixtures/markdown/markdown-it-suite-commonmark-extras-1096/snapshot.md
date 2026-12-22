## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:paragraph[8,16] enter:chunk-text[8,15] enter:data[8,9] exit:data[8,9] enter:data[9,15] exit:data[9,15] exit:chunk-text[8,15] exit:paragraph[8,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,29] enter:chunk-text[17,28] enter:data[17,28] exit:data[17,28] exit:chunk-text[17,28] exit:paragraph[17,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Paragraph[0,7]
    children[0]: LinkReference[0,5] name="foo" value="foo"
      children: Text[1,4] value="foo"
    children[1]: Text[5,6] value="("
  children[1]: Paragraph[8,16]
    children[0]: ImageReference[8,14] name="foo" value="foo"
      children: Text[10,13] value="foo"
    children[1]: Text[14,15] value="("
  children[2]: Definition[17,29] name="foo" value="foo" url[24,28]
```

## prints {"mode":"beautify"}: code

```
[foo](

![foo](

[foo]: /url
```

## prints {"mode":"copy"}: code

```
[foo](

![foo](

[foo]: /url

```
