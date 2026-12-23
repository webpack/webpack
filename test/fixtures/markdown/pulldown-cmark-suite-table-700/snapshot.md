## tokenizes: tokens

```
enter:paragraph[0,120] enter:chunk-text[0,119] enter:data[0,74] exit:data[0,74] enter:code-text[74,85] enter:code-text-sequence[74,75] exit:code-text-sequence[74,75] enter:code-text-data[75,84] exit:code-text-data[75,84] enter:code-text-sequence[84,85] exit:code-text-sequence[84,85] exit:code-text[74,85] enter:data[85,106] exit:data[85,106] enter:code-text[106,117] enter:code-text-sequence[106,107] exit:code-text-sequence[106,107] enter:code-text-data[107,116] exit:code-text-data[107,116] enter:code-text-sequence[116,117] exit:code-text-sequence[116,117] exit:code-text[106,117] enter:data[117,119] exit:data[117,119] exit:chunk-text[0,119] exit:paragraph[0,120] end=120
```

## parses: tree

```
Root[0,120]
  children: Paragraph[0,120]
    children[0]: Text[0,15] value="Q: Knock knock."
    children[1]: Text[15,16] value="\n"
    children[2]: Text[16,31] value="A: Who's there."
    children[3]: Text[31,32] value="\n"
    children[4]: Text[32,52] value="Q: Interrupting cow."
    children[5]: Text[52,53] value="\n"
    children[6]: Text[53,71] value="A: Interrupting —?"
    children[7]: Text[71,72] value="\n"
    children[8]: Text[72,74] value="| "
    children[9]: InlineCode[74,85] value="Moo\\\\|ooo"
    children[10]: Text[85,87] value=" |"
    children[11]: Text[87,88] value="\n"
    children[12]: Text[88,103] value="|-------------|"
    children[13]: Text[103,104] value="\n"
    children[14]: Text[104,106] value="| "
    children[15]: InlineCode[106,117] value="ooo\\\\|ooo"
    children[16]: Text[117,119] value=" |"
```

## prints {"mode":"beautify"}: code

```
Q: Knock knock.
A: Who's there.
Q: Interrupting cow.
A: Interrupting —?
| `Moo\\|ooo` |
|-------------|
| `ooo\\|ooo` |
```

## prints {"mode":"copy"}: code

```
Q: Knock knock.
A: Who's there.
Q: Interrupting cow.
A: Interrupting —?
| `Moo\\|ooo` |
|-------------|
| `ooo\\|ooo` |

```
