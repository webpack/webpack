## tokenizes: tokens

```
enter:paragraph[0,40] enter:chunk-text[0,39] enter:data[0,5] exit:data[0,5] enter:emphasis[5,10] enter:attention-sequence[5,6] exit:attention-sequence[5,6] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] enter:attention-sequence[9,10] exit:attention-sequence[9,10] exit:emphasis[5,10] enter:data[10,39] exit:data[10,39] exit:chunk-text[0,39] exit:paragraph[0,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,55] enter:chunk-text[41,55] enter:data[41,42] exit:data[41,42] enter:data[42,47] exit:data[42,47] enter:emphasis[47,52] enter:attention-sequence[47,48] exit:attention-sequence[47,48] enter:chunk-text[48,51] enter:data[48,51] exit:data[48,51] exit:chunk-text[48,51] enter:attention-sequence[51,52] exit:attention-sequence[51,52] exit:emphasis[47,52] enter:data[52,53] exit:data[52,53] enter:data[53,55] exit:data[53,55] exit:chunk-text[41,55] exit:paragraph[41,55] end=55
```

## parses: tree

```
Root[0,55]
  children[0]: Definition[0,40] name="foo *bar*" value="foo *bar*" url[13,22] title[24,38]
  children[1]: Paragraph[41,55]
    children: ImageReference[41,55] name="foo *bar*" value="foo *bar*"
      children[0]: Text[43,47] value="foo "
      children[1]: Emphasis[47,52]
        children: Text[48,51] value="bar"
```

## prints {"mode":"beautify"}: code

```
[foo *bar*]: train.jpg "train &amp; tracks"

![foo *bar*][]
```

## prints {"mode":"copy"}: code

```
[foo *bar*]: train.jpg "train & tracks"

![foo *bar*][]
```
