## tokenizes: tokens

```
enter:paragraph[0,65] enter:chunk-text[0,64] enter:data[0,1] exit:data[0,1] enter:code-text[1,4] enter:code-text-sequence[1,2] exit:code-text-sequence[1,2] enter:code-text-data[2,3] exit:code-text-data[2,3] enter:code-text-sequence[3,4] exit:code-text-sequence[3,4] exit:code-text[1,4] enter:data[4,5] exit:data[4,5] enter:data[5,8] exit:data[5,8] enter:data[8,16] exit:data[8,16] enter:data[16,19] exit:data[16,19] enter:data[19,20] exit:data[19,20] enter:character-escape[20,22] exit:character-escape[20,22] enter:data[22,23] exit:data[22,23] enter:data[23,26] exit:data[23,26] enter:data[26,29] exit:data[26,29] enter:data[29,32] exit:data[29,32] enter:data[32,33] exit:data[32,33] enter:code-text[33,36] enter:code-text-sequence[33,34] exit:code-text-sequence[33,34] enter:code-text-data[34,35] exit:code-text-data[34,35] enter:code-text-sequence[35,36] exit:code-text-sequence[35,36] exit:code-text[33,36] enter:data[36,43] exit:data[36,43] enter:data[43,46] exit:data[43,46] enter:data[46,47] exit:data[46,47] enter:code-text[47,50] enter:code-text-sequence[47,48] exit:code-text-sequence[47,48] enter:code-text-data[48,49] exit:code-text-data[48,49] enter:code-text-sequence[49,50] exit:code-text-sequence[49,50] exit:code-text[47,50] enter:character-escape[50,52] exit:character-escape[50,52] enter:data[52,53] exit:data[52,53] enter:data[53,56] exit:data[53,56] enter:data[56,57] exit:data[56,57] enter:code-text[57,60] enter:code-text-sequence[57,58] exit:code-text-sequence[57,58] enter:code-text-data[58,59] exit:code-text-data[58,59] enter:code-text-sequence[59,60] exit:code-text-sequence[59,60] exit:code-text[57,60] enter:data[60,62] exit:data[60,62] enter:data[62,64] exit:data[62,64] exit:chunk-text[0,64] exit:paragraph[0,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:paragraph[66,168] enter:chunk-text[66,167] enter:data[66,67] exit:data[66,67] enter:code-text[67,70] enter:code-text-sequence[67,68] exit:code-text-sequence[67,68] enter:code-text-data[68,69] exit:code-text-data[68,69] enter:code-text-sequence[69,70] exit:code-text-sequence[69,70] exit:code-text[67,70] enter:data[70,79] exit:data[70,79] enter:data[79,95] exit:data[79,95] enter:data[95,96] exit:data[95,96] enter:character-escape[96,98] exit:character-escape[96,98] enter:data[98,109] exit:data[98,109] enter:data[109,120] exit:data[109,120] enter:data[120,121] exit:data[120,121] enter:code-text[121,124] enter:code-text-sequence[121,122] exit:code-text-sequence[121,122] enter:code-text-data[122,123] exit:code-text-data[122,123] enter:code-text-sequence[123,124] exit:code-text-sequence[123,124] exit:code-text[121,124] enter:data[124,138] exit:data[124,138] enter:data[138,139] exit:data[138,139] enter:code-text[139,142] enter:code-text-sequence[139,140] exit:code-text-sequence[139,140] enter:code-text-data[140,141] exit:code-text-data[140,141] enter:code-text-sequence[141,142] exit:code-text-sequence[141,142] exit:code-text[139,142] enter:character-escape[142,144] exit:character-escape[142,144] enter:data[144,155] exit:data[144,155] enter:data[155,156] exit:data[155,156] enter:code-text[156,159] enter:code-text-sequence[156,157] exit:code-text-sequence[156,157] enter:code-text-data[157,158] exit:code-text-data[157,158] enter:code-text-sequence[158,159] exit:code-text-sequence[158,159] exit:code-text[156,159] enter:data[159,167] exit:data[159,167] exit:chunk-text[66,167] exit:paragraph[66,168] end=168
```

## parses: tree

```
Root[0,168]
  children[0]: Paragraph[0,65]
    children[0]: LinkReference[0,7] name="`f`" value="`f`"
      children: InlineCode[1,4] value="f"
    children[1]: Text[7,8] value="\n"
    children[2]: LinkReference[8,18] name="&semi;" value="&semi;"
      children: Text[9,15] value=";"
    children[3]: Text[18,19] value="\n"
    children[4]: LinkReference[19,25] name="\\;" value="\\;"
      children: Text[20,22] value=";"
    children[5]: Text[25,26] value="\n"
    children[6]: LinkReference[26,31] name=";" value=";"
      children: Text[27,28] value=";"
    children[7]: Text[31,32] value="\n"
    children[8]: LinkReference[32,45] name="`f`&semi;" value="`f`&semi;"
      children[0]: InlineCode[33,36] value="f"
      children[1]: Text[36,42] value=";"
    children[9]: Text[45,46] value="\n"
    children[10]: LinkReference[46,55] name="`f`\\;" value="`f`\\;"
      children[0]: InlineCode[47,50] value="f"
      children[1]: Text[50,52] value=";"
    children[11]: Text[55,56] value="\n"
    children[12]: LinkReference[56,64] name="`f`;" value="`f`;"
      children[0]: InlineCode[57,60] value="f"
      children[1]: Text[60,61] value=";"
  children[1]: Definition[66,79] name="`f`" value="`f`" url[73,78]
  children[2]: Definition[79,95] name="&semi;" value="&semi;" url[89,94]
  children[3]: Definition[95,109] name="\\;" value="\\;" url[101,108]
  children[4]: Definition[109,120] name=";" value=";" url[114,119]
  children[5]: Definition[120,138] name="`f`&semi;" value="`f`&semi;" url[133,137]
  children[6]: Definition[138,155] name="`f`\\;" value="`f`\\;" url[147,154]
  children[7]: Definition[155,168] name="`f`;" value="`f`;" url[163,167]
```

## prints {"mode":"beautify"}: code

```
[`f`][]
[&semi;][]
[\;][]
[;][]
[`f`&semi;][]
[`f`\;][]
[`f`;][]

[`f`]: alpha

[&semi;]: bravo

[\;]: charlie

[;]: delta

[`f`&semi;]: echo

[`f`\;]: foxtrot

[`f`;]: golf
```

## prints {"mode":"copy"}: code

```
[`f`][]
[&semi;][]
[\;][]
[;][]
[`f`&semi;][]
[`f`\;][]
[`f`;][]

[`f`]: alpha
[&semi;]: bravo
[\;]: charlie
[;]: delta
[`f`&semi;]: echo
[`f`\;]: foxtrot
[`f`;]: golf

```
