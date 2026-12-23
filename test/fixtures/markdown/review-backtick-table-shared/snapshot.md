## tokenizes: tokens

```
enter:paragraph[0,49] enter:chunk-text[0,48] enter:data[0,2] exit:data[0,2] enter:strong[2,30] enter:attention-sequence[2,4] exit:attention-sequence[2,4] enter:chunk-text[4,28] enter:data[4,8] exit:data[4,8] enter:code-text[8,14] enter:code-text-sequence[8,9] exit:code-text-sequence[8,9] enter:code-text-data[9,13] exit:code-text-data[9,13] enter:code-text-sequence[13,14] exit:code-text-sequence[13,14] exit:code-text[8,14] enter:data[14,15] exit:data[14,15] enter:emphasis[15,24] enter:attention-sequence[15,16] exit:attention-sequence[15,16] enter:chunk-text[16,23] enter:data[16,20] exit:data[16,20] enter:code-text[20,23] enter:code-text-sequence[20,21] exit:code-text-sequence[20,21] enter:code-text-data[21,22] exit:code-text-data[21,22] enter:code-text-sequence[22,23] exit:code-text-sequence[22,23] exit:code-text[20,23] exit:chunk-text[16,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[15,24] enter:data[24,28] exit:data[24,28] exit:chunk-text[4,28] enter:attention-sequence[28,30] exit:attention-sequence[28,30] exit:strong[2,30] enter:data[30,33] exit:data[30,33] enter:code-text[33,36] enter:code-text-sequence[33,34] exit:code-text-sequence[33,34] enter:code-text-data[34,35] exit:code-text-data[34,35] enter:code-text-sequence[35,36] exit:code-text-sequence[35,36] exit:code-text[33,36] enter:data[36,48] exit:data[36,48] exit:chunk-text[0,48] exit:paragraph[0,49] end=49
```

## parses: tree

```
Root[0,49]
  children: Paragraph[0,49]
    children[0]: Text[0,2] value="| "
    children[1]: Strong[2,30]
      children[0]: Text[4,8] value="one "
      children[1]: InlineCode[8,14] value="a\\|b"
      children[2]: Text[14,15] value=" "
      children[3]: Emphasis[15,24]
        children[0]: Text[16,20] value="two "
        children[1]: InlineCode[20,23] value="c"
      children[4]: Text[24,28] value=" end"
    children[2]: Text[30,33] value=" | "
    children[3]: InlineCode[33,36] value="d"
    children[4]: Text[36,38] value=" |"
    children[5]: Text[38,39] value="\n"
    children[6]: Text[39,48] value="| - | - |"
```

## prints {"mode":"beautify"}: code

```
| **one `a\|b` *two `c`* end** | `d` |
| - | - |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| **one `a\|b` *two `c`* end** | `d` |
| --- | --- |
```

## prints {"mode":"copy"}: code

```
| **one `a\|b` *two `c`* end** | `d` |
| - | - |

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,49]
  children: Table[0,49] value=","
    children: TableRow[0,39]
      children[0]: TableCell[2,30]
        children: Strong[2,30]
          children[0]: Text[4,8] value="one "
          children[1]: InlineCode[8,14] value="a|b"
          children[2]: Text[14,15] value=" "
          children[3]: Emphasis[15,24]
            children[0]: Text[16,20] value="two "
            children[1]: InlineCode[20,23] value="c"
          children[4]: Text[24,28] value=" end"
      children[1]: TableCell[33,36]
        children: InlineCode[33,36] value="d"
```
