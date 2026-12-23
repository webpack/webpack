## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:emphasis[0,6] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[0,6] enter:data[6,7] exit:data[6,7] enter:data[7,16] exit:data[7,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,34] enter:chunk-text[18,33] enter:emphasis[18,24] enter:attention-sequence[18,19] exit:attention-sequence[18,19] enter:chunk-text[19,23] enter:data[19,23] exit:data[19,23] exit:chunk-text[19,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[18,24] enter:data[24,25] exit:data[24,25] enter:data[25,33] exit:data[25,33] exit:chunk-text[18,33] exit:paragraph[18,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,47] enter:chunk-text[35,46] enter:emphasis[35,45] enter:attention-sequence[35,36] exit:attention-sequence[35,36] enter:chunk-text[36,44] enter:data[36,44] exit:data[36,44] exit:chunk-text[36,44] enter:attention-sequence[44,45] exit:attention-sequence[44,45] exit:emphasis[35,45] enter:data[45,46] exit:data[45,46] exit:chunk-text[35,46] exit:paragraph[35,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:paragraph[48,59] enter:chunk-text[48,58] enter:emphasis[48,57] enter:attention-sequence[48,49] exit:attention-sequence[48,49] enter:chunk-text[49,56] enter:data[49,56] exit:data[49,56] exit:chunk-text[49,56] enter:attention-sequence[56,57] exit:attention-sequence[56,57] exit:emphasis[48,57] enter:data[57,58] exit:data[57,58] exit:chunk-text[48,58] exit:paragraph[48,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:paragraph[60,75] enter:chunk-text[60,74] enter:data[60,74] exit:data[60,74] exit:chunk-text[60,74] exit:paragraph[60,75] enter:line-ending-blank[75,76] exit:line-ending-blank[75,76] enter:paragraph[76,92] enter:chunk-text[76,91] enter:data[76,91] exit:data[76,91] exit:chunk-text[76,91] exit:paragraph[76,92] end=92
```

## parses: tree

```
Root[0,92]
  children[0]: Paragraph[0,17]
    children[0]: Text[0,1] value="*"
    children[1]: LinkReference[1,16] name="my ref" value="my  ref"
      children: Text[2,6] value="foo*"
  children[1]: Paragraph[18,34]
    children[0]: Text[18,19] value="*"
    children[1]: LinkReference[19,33] name="my ref" value="my\nref"
      children: Text[20,24] value="foo*"
  children[2]: Paragraph[35,47]
    children[0]: Text[35,36] value="*"
    children[1]: LinkReference[36,46] name="my ref*" value="my  ref*"
      children: Text[37,45] value="my  ref*"
  children[3]: Paragraph[48,59]
    children[0]: Text[48,49] value="*"
    children[1]: LinkReference[49,58] name="my ref*" value="my\nref*"
      children[0]: Text[50,52] value="my"
      children[1]: Text[52,53] value="\n"
      children[2]: Text[53,57] value="ref*"
  children[4]: Definition[60,75] name="my ref" value="my ref" url[70,74]
  children[5]: Definition[76,92] name="my ref*" value="my ref*" url[87,91]
```

## prints {"mode":"beautify"}: code

```
*[foo*][my  ref]

*[foo*][my
ref]

*[my  ref*]

*[my
ref*]

[my ref]: /uri

[my ref*]: /uri
```

## prints {"mode":"copy"}: code

```
*[foo*][my  ref]

*[foo*][my
ref]

*[my  ref*]

*[my
ref*]

[my ref]: /uri

[my ref*]: /uri

```
