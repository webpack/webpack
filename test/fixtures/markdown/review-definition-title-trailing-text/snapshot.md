## tokenizes: tokens

```
enter:paragraph[0,30] enter:chunk-text[0,29] enter:data[0,29] exit:data[0,29] exit:chunk-text[0,29] exit:paragraph[0,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:paragraph[31,35] enter:chunk-text[31,34] enter:data[31,34] exit:data[31,34] exit:chunk-text[31,34] exit:paragraph[31,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,66] enter:chunk-text[36,65] enter:data[36,65] exit:data[36,65] exit:chunk-text[36,65] exit:paragraph[36,66] enter:line-ending-blank[66,67] exit:line-ending-blank[66,67] enter:paragraph[67,71] enter:chunk-text[67,70] enter:data[67,70] exit:data[67,70] exit:chunk-text[67,70] exit:paragraph[67,71] end=71
```

## parses: tree

```
Root[0,71]
  children[0]: Paragraph[0,30]
    children[0]: Text[0,16] value="[a]: /url \"first"
    children[1]: Text[16,17] value="\n"
    children[2]: Text[17,29] value="second\" junk"
  children[1]: Paragraph[31,35]
    children: Text[31,34] value="[a]"
  children[2]: Definition[36,46] name="b" value="b" url[41,45]
  children[3]: Paragraph[46,66]
    children[0]: Text[46,52] value="\"first"
    children[1]: Text[52,53] value="\n"
    children[2]: Text[53,65] value="second\" junk"
  children[4]: Paragraph[67,71]
    children: LinkReference[67,70] name="b" value="b"
      children: Text[68,69] value="b"
```

## prints {"mode":"beautify"}: code

```
[a]: /url "first
second" junk

[a]

[b]: /url

"first
second" junk

[b]
```

## prints {"mode":"copy"}: code

```
[a]: /url "first
second" junk

[a]

[b]: /url
"first
second" junk

[b]

```
