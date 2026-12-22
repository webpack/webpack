## tokenizes: tokens

```
enter:paragraph[0,75] enter:chunk-text[0,74] enter:data[0,12] exit:data[0,12] enter:code-text[12,24] enter:code-text-sequence[12,13] exit:code-text-sequence[12,13] enter:code-text-data[13,23] exit:code-text-data[13,23] enter:code-text-sequence[23,24] exit:code-text-sequence[23,24] exit:code-text[12,24] enter:data[24,40] exit:data[24,40] enter:code-text[40,52] enter:code-text-sequence[40,41] exit:code-text-sequence[40,41] enter:code-text-data[41,51] exit:code-text-data[41,51] enter:code-text-sequence[51,52] exit:code-text-sequence[51,52] exit:code-text[40,52] enter:data[52,58] exit:data[52,58] enter:code-text[58,70] enter:code-text-sequence[58,59] exit:code-text-sequence[58,59] enter:code-text-data[59,69] exit:code-text-data[59,69] enter:code-text-sequence[69,70] exit:code-text-sequence[69,70] exit:code-text[58,70] enter:data[70,74] exit:data[70,74] exit:chunk-text[0,74] exit:paragraph[0,75] enter:line-ending-blank[75,77] exit:line-ending-blank[75,77] enter:paragraph[77,95] enter:chunk-text[77,94] enter:data[77,94] exit:data[77,94] exit:chunk-text[77,94] exit:paragraph[77,95] enter:line-ending-blank[95,97] exit:line-ending-blank[95,97] enter:paragraph[97,123] enter:chunk-text[97,122] enter:data[97,122] exit:data[97,122] exit:chunk-text[97,122] exit:paragraph[97,123] end=123
```

## parses: tree

```
Root[0,123]
  children[0]: Paragraph[0,75]
    children[0]: Text[0,12] value="[abc] check "
    children[1]: InlineCode[12,24] value="foobar_raz"
    children[2]: Text[24,25] value="\n"
    children[3]: Text[26,40] value="Some preamble "
    children[4]: InlineCode[40,52] value="foobar_raz"
    children[5]: Text[52,58] value=", not "
    children[6]: InlineCode[58,70] value="barfoo_raz"
    children[7]: Text[70,71] value="\n"
    children[8]: Text[72,74] value=":D"
  children[1]: Paragraph[77,95]
    children: Text[78,94] value="This should fix:"
  children[2]: Paragraph[97,123]
    children[0]: Text[98,102] value=">"
    children[1]: Text[102,122] value=" Something is wrong!"
```

## prints {"mode":"beautify"}: code

```
[abc] check `foobar_raz`
Some preamble `foobar_raz`, not `barfoo_raz`
:D

This should fix:

&gt; Something is wrong!
```

## prints {"mode":"copy"}: code

```
[abc] check `foobar_raz`
 Some preamble `foobar_raz`, not `barfoo_raz`
 :D
 
 This should fix:
 
 &gt; Something is wrong!

```
