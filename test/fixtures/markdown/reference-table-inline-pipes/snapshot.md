## tokenizes: tokens

```
enter:paragraph[0,58] enter:chunk-text[0,57] enter:data[0,2] exit:data[0,2] enter:code-text[2,8] enter:code-text-sequence[2,3] exit:code-text-sequence[2,3] enter:code-text-data[3,7] exit:code-text-data[3,7] enter:code-text-sequence[7,8] exit:code-text-sequence[7,8] exit:code-text[2,8] enter:data[8,11] exit:data[8,11] enter:strong[11,24] enter:attention-sequence[11,13] exit:attention-sequence[11,13] enter:chunk-text[13,22] enter:link[13,22] enter:label-link[13,16] enter:label-marker[13,14] exit:label-marker[13,14] enter:label-text[14,15] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] exit:label-text[14,15] enter:label-marker[15,16] exit:label-marker[15,16] exit:label-link[13,16] enter:resource[16,22] enter:resource-destination[17,21] exit:resource-destination[17,21] exit:resource[16,22] exit:link[13,22] exit:chunk-text[13,22] enter:attention-sequence[22,24] exit:attention-sequence[22,24] exit:strong[11,24] enter:data[24,50] exit:data[24,50] enter:character-escape[50,52] exit:character-escape[50,52] enter:character-escape[52,54] exit:character-escape[52,54] enter:data[54,57] exit:data[54,57] exit:chunk-text[0,57] exit:paragraph[0,58] end=58
```

## parses: tree

```
Root[0,58]
  children: Paragraph[0,58]
    children[0]: Text[0,2] value="| "
    children[1]: InlineCode[2,8] value="a\\|b"
    children[2]: Text[8,11] value=" | "
    children[3]: Strong[11,24]
      children: Link[13,22] url[17,21]
        children: Text[14,15] value="x"
    children[4]: Text[24,26] value=" |"
    children[5]: Text[26,27] value="\n"
    children[6]: Text[27,36] value="| - | - |"
    children[7]: Text[36,37] value="\n"
    children[8]: Text[37,50] value="| C:\\temp | a"
    children[9]: Text[50,52] value="\\"
    children[10]: Text[52,54] value="|"
    children[11]: Text[54,57] value="b |"
```

## prints {"mode":"beautify"}: code

```
| `a\|b` | **[x](/a*b)** |
| - | - |
| C:\temp | a\\\|b |
```

## prints {"mode":"copy"}: code

```
| `a\|b` | **[x](/a*b)** |
| - | - |
| C:\temp | a\\\|b |

```
