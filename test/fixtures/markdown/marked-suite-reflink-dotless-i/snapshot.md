## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,7] exit:data[0,7] enter:data[7,12] exit:data[7,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,28] enter:chunk-text[14,27] enter:data[14,22] exit:data[14,22] enter:data[22,27] exit:data[22,27] exit:chunk-text[14,27] exit:paragraph[14,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:paragraph[29,42] enter:chunk-text[29,41] enter:data[29,36] exit:data[29,36] enter:data[36,41] exit:data[36,41] exit:chunk-text[29,41] exit:paragraph[29,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:paragraph[43,56] enter:chunk-text[43,55] enter:data[43,51] exit:data[43,51] enter:data[51,55] exit:data[51,55] exit:chunk-text[43,55] exit:paragraph[43,56] enter:line-ending-blank[56,57] exit:line-ending-blank[56,57] enter:paragraph[57,70] enter:chunk-text[57,69] enter:data[57,64] exit:data[57,64] enter:data[64,69] exit:data[64,69] exit:chunk-text[57,69] exit:paragraph[57,70] enter:line-ending-blank[70,71] exit:line-ending-blank[70,71] enter:paragraph[71,122] enter:chunk-text[71,121] enter:data[71,85] exit:data[71,85] enter:data[85,100] exit:data[85,100] enter:data[100,121] exit:data[100,121] exit:chunk-text[71,121] exit:paragraph[71,122] end=122
```

## parses: tree

```
Root[0,122]
  children[0]: Paragraph[0,13]
    children: LinkReference[0,12] name="kir" value="kir"
      children: Text[1,6] value="first"
  children[1]: Paragraph[14,28]
    children: LinkReference[14,27] name="kir" value="kır"
      children: Text[15,21] value="second"
  children[2]: Paragraph[29,42]
    children: LinkReference[29,41] name="kir" value="KıR"
      children: Text[30,35] value="third"
  children[3]: Paragraph[43,56]
    children: LinkReference[43,55] name="ssi" value="ßı"
      children: Text[44,50] value="fourth"
  children[4]: Paragraph[57,70]
    children: LinkReference[57,69] name="kir" value="KIR"
      children: Text[58,63] value="fifth"
  children[5]: Definition[71,85] name="kir" value="kir" url[78,84]
  children[6]: Definition[85,100] name="kir" value="kır" url[92,99]
  children[7]: Definition[100,122] name="ssi" value="SSı" url[107,121]
```

## prints {"mode":"beautify"}: code

```
[first][kir]

[second][kır]

[third][KıR]

[fourth][ßı]

[fifth][KIR]

[kir]: /first

[kır]: /second

[SSı]: /sharp-dotless
```

## prints {"mode":"copy"}: code

```
[first][kir]

[second][kır]

[third][KıR]

[fourth][ßı]

[fifth][KIR]

[kir]: /first
[kır]: /second
[SSı]: /sharp-dotless

```
