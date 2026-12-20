## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,9] exit:data[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,27] enter:chunk-text[11,26] enter:data[11,26] exit:data[11,26] exit:chunk-text[11,26] exit:paragraph[11,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,39] enter:chunk-text[28,38] enter:data[28,30] exit:data[28,30] enter:character-escape[30,32] exit:character-escape[30,32] enter:data[32,38] exit:data[32,38] exit:chunk-text[28,38] exit:paragraph[28,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,61] enter:chunk-text[40,60] enter:data[40,42] exit:data[40,42] enter:character-escape[42,44] exit:character-escape[42,44] enter:data[44,60] exit:data[44,60] exit:chunk-text[40,60] exit:paragraph[40,61] end=61
```

## parses: tree

```
Root[0,61]
  children[0]: Paragraph[0,10]
    children: LinkReference[0,9] name="a&amp;b" value="a&amp;b"
      children[0]: Text[1,2] value="a"
      children[1]: Text[2,7] value="&"
      children[2]: Text[7,8] value="b"
  children[1]: Definition[11,27] name="a&amp;b" value="a&amp;b" url[22,26]
  children[2]: Paragraph[28,39]
    children: LinkReference[28,38] name="a\\&amp;b" value="a\\&amp;b"
      children[0]: Text[29,30] value="a"
      children[1]: Text[30,32] value="&"
      children[2]: Text[32,37] value="amp;b"
  children[3]: Definition[40,61] name="a\\&amp;b" value="a\\&amp;b" url[52,60]
```

## prints {"mode":"beautify"}: code

```
[a&amp;b]

[a&amp;b]: /url

[a\&amp;b]

[a\&amp;b]: /escaped
```

## prints {"mode":"copy"}: code

```
[a&amp;b]

[a&amp;b]: /url

[a\&amp;b]

[a\&amp;b]: /escaped

```
