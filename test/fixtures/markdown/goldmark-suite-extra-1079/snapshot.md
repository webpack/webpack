## tokenizes: tokens

```
enter:paragraph[0,83] enter:chunk-text[0,82] enter:data[0,52] exit:data[0,52] enter:data[52,82] exit:data[52,82] exit:chunk-text[0,82] exit:paragraph[0,83] enter:line-ending-blank[83,84] exit:line-ending-blank[83,84] enter:paragraph[84,104] enter:chunk-text[84,103] enter:data[84,96] exit:data[84,96] enter:data[96,103] exit:data[96,103] exit:chunk-text[84,103] exit:paragraph[84,104] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:paragraph[105,126] enter:chunk-text[105,125] enter:data[105,112] exit:data[105,112] enter:data[112,118] exit:data[112,118] enter:data[118,122] exit:data[118,122] enter:data[122,125] exit:data[122,125] exit:chunk-text[105,125] exit:paragraph[105,126] end=126
```

## parses: tree

```
Root[0,126]
  children[0]: Definition[0,33] name="docs" value="docs" url[8,32]
  children[1]: Paragraph[33,83]
    children[0]: Text[33,51] value="(see the changelog"
    children[1]: Text[51,52] value="\n"
    children[2]: Text[52,82] value="[api]: https://example.com/api"
  children[2]: Definition[84,92] name="a" value="a" url[89,91]
  children[3]: Paragraph[92,104]
    children: Text[92,103] value="\"x\" [b]: /b"
  children[4]: Paragraph[105,126]
    children[0]: LinkReference[105,111] name="docs" value="docs"
      children: Text[106,110] value="docs"
    children[1]: Text[111,118] value=" [api] "
    children[2]: LinkReference[118,121] name="a" value="a"
      children: Text[119,120] value="a"
    children[3]: Text[121,125] value=" [b]"
```

## prints {"mode":"beautify"}: code

```
[docs]: https://example.com/docs

(see the changelog
[api]: https://example.com/api

[a]: /a

"x" [b]: /b

[docs] [api] [a] [b]
```

## prints {"mode":"copy"}: code

```
[docs]: https://example.com/docs
(see the changelog
[api]: https://example.com/api

[a]: /a
"x" [b]: /b

[docs] [api] [a] [b]

```
