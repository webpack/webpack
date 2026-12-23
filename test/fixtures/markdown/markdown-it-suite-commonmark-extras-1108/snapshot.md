## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,7] exit:data[0,7] enter:data[7,12] exit:data[7,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,28] enter:chunk-text[14,27] enter:data[14,15] exit:data[14,15] enter:data[15,22] exit:data[15,22] enter:data[22,27] exit:data[22,27] exit:chunk-text[14,27] exit:paragraph[14,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,55] enter:chunk-text[29,54] enter:data[29,42] exit:data[29,42] enter:data[42,54] exit:data[42,54] exit:chunk-text[29,54] exit:paragraph[29,55] end=55
```

## parses: tree

```
Root[0,55]
  children[0]: Paragraph[0,13]
    children[0]: LinkReference[0,5] name="foo" value="foo"
      children: Text[1,4] value="foo"
    children[1]: Text[5,7] value="(<"
    children[2]: LinkReference[7,12] name="bar" value="bar"
      children: Text[8,11] value="bar"
  children[1]: Paragraph[14,28]
    children[0]: ImageReference[14,20] name="foo" value="foo"
      children: Text[16,19] value="foo"
    children[1]: Text[20,22] value="(<"
    children[2]: LinkReference[22,27] name="bar" value="bar"
      children: Text[23,26] value="bar"
  children[2]: Definition[29,42] name="foo" value="foo" url[36,41]
  children[3]: Definition[42,55] name="bar" value="bar" url[49,54]
```

## prints {"mode":"beautify"}: code

```
[foo](<[bar]

![foo](<[bar]

[foo]: /url1

[bar]: /url2
```

## prints {"mode":"copy"}: code

```
[foo](<[bar]

![foo](<[bar]

[foo]: /url1
[bar]: /url2

```
