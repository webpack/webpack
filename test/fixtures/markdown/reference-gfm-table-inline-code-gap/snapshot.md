## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,14] exit:data[0,14] enter:code-text[14,17] enter:code-text-sequence[14,15] exit:code-text-sequence[14,15] enter:code-text-data[15,16] exit:code-text-data[15,16] enter:code-text-sequence[16,17] exit:code-text-sequence[16,17] exit:code-text[14,17] enter:data[17,19] exit:data[17,19] exit:chunk-text[0,19] exit:paragraph[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: Paragraph[0,20]
    children[0]: Text[0,5] value="| h |"
    children[1]: Text[5,6] value="\n"
    children[2]: Text[6,11] value="| - |"
    children[3]: Text[11,12] value="\n"
    children[4]: Text[12,14] value="| "
    children[5]: InlineCode[14,17] value="x"
    children[6]: Text[17,19] value=" |"
```

## prints {"mode":"beautify"}: code

```
| h |
| - |
| `x` |
```

## prints {"mode":"copy"}: code

```
| h |
| - |
| `x` |

```
