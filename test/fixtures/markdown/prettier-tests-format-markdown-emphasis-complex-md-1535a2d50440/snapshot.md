## tokenizes: tokens

```
enter:paragraph[0,58] enter:chunk-text[0,57] enter:strong[0,57] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,55] enter:data[2,27] exit:data[2,27] enter:emphasis[27,36] enter:attention-sequence[27,28] exit:attention-sequence[27,28] enter:chunk-text[28,35] enter:data[28,35] exit:data[28,35] exit:chunk-text[28,35] enter:attention-sequence[35,36] exit:attention-sequence[35,36] exit:emphasis[27,36] enter:data[36,49] exit:data[36,49] enter:emphasis[49,54] enter:attention-sequence[49,50] exit:attention-sequence[49,50] enter:chunk-text[50,53] enter:data[50,53] exit:data[50,53] exit:chunk-text[50,53] enter:attention-sequence[53,54] exit:attention-sequence[53,54] exit:emphasis[49,54] enter:data[54,55] exit:data[54,55] exit:chunk-text[2,55] enter:attention-sequence[55,57] exit:attention-sequence[55,57] exit:strong[0,57] exit:chunk-text[0,57] exit:paragraph[0,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:paragraph[59,66] enter:chunk-text[59,65] enter:emphasis[59,64] enter:attention-sequence[59,60] exit:attention-sequence[59,60] enter:chunk-text[60,63] enter:data[60,63] exit:data[60,63] exit:chunk-text[60,63] enter:attention-sequence[63,64] exit:attention-sequence[63,64] exit:emphasis[59,64] enter:data[64,65] exit:data[64,65] exit:chunk-text[59,65] exit:paragraph[59,66] end=66
```

## parses: tree

```
Root[0,66]
  children[0]: Paragraph[0,58]
    children: Strong[0,57]
      children[0]: Text[2,27] value="Do you want to request a "
      children[1]: Emphasis[27,36]
        children: Text[28,35] value="feature"
      children[2]: Text[36,49] value=" or report a "
      children[3]: Emphasis[49,54]
        children: Text[50,53] value="bug"
      children[4]: Text[54,55] value="?"
  children[1]: Paragraph[59,66]
    children[0]: Emphasis[59,64]
      children: Text[60,63] value="bug"
    children[1]: Text[64,65] value="?"
```

## prints {"mode":"beautify"}: code

```
**Do you want to request a *feature* or report a *bug*?**

*bug*?
```

## prints {"mode":"copy"}: code

```
**Do you want to request a *feature* or report a *bug*?**

*bug*?

```
