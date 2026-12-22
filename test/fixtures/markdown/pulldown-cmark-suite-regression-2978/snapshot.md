## tokenizes: tokens

```
enter:paragraph[0,127] enter:chunk-text[0,126] enter:data[0,38] exit:data[0,38] enter:data[38,70] exit:data[38,70] enter:data[70,100] exit:data[70,100] enter:data[100,126] exit:data[100,126] exit:chunk-text[0,126] exit:paragraph[0,127] enter:line-ending-blank[127,128] exit:line-ending-blank[127,128] enter:paragraph[128,171] enter:chunk-text[128,170] enter:data[128,142] exit:data[128,142] enter:data[142,145] exit:data[142,145] enter:data[145,153] exit:data[145,153] enter:data[153,156] exit:data[153,156] enter:data[156,162] exit:data[156,162] enter:data[162,165] exit:data[162,165] enter:data[165,168] exit:data[165,168] enter:data[168,170] exit:data[168,170] exit:chunk-text[128,170] exit:paragraph[128,171] end=171
```

## parses: tree

```
Root[0,171]
  children[0]: Definition[0,38] name="first\u0000second" value="first\u0000second" url[16,37]
  children[1]: Definition[38,70] name="start\u0000" value="start\u0000" url[48,69]
  children[2]: Definition[70,100] name="\u0000end" value="\u0000end" url[78,99]
  children[3]: Definition[100,127] name="\u0000" value="\u0000" url[105,126]
  children[4]: Paragraph[128,171]
    children[0]: Text[128,144] value="[first�second][]"
    children[1]: Text[144,145] value="\n"
    children[2]: Text[145,155] value="[start�][]"
    children[3]: Text[155,156] value="\n"
    children[4]: Text[156,164] value="[�end][]"
    children[5]: Text[164,165] value="\n"
    children[6]: Text[165,170] value="[�][]"
```

## prints {"mode":"beautify"}: code

```
[first\u0000second]: https://example.com/a

[start\u0000]: https://example.com/b

[\u0000end]: https://example.com/c

[\u0000]: https://example.com/d

[first�second][]
[start�][]
[�end][]
[�][]
```

## prints {"mode":"copy"}: code

```
[first\u0000second]: https://example.com/a
[start\u0000]: https://example.com/b
[\u0000end]: https://example.com/c
[\u0000]: https://example.com/d

[first�second][]
[start�][]
[�end][]
[�][]

```
