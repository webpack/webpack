## tokenizes: tokens

```
enter:paragraph[0,34] enter:chunk-text[0,33] enter:data[0,8] exit:data[0,8] enter:data[8,21] exit:data[8,21] enter:data[21,29] exit:data[21,29] enter:data[29,33] exit:data[29,33] exit:chunk-text[0,33] exit:paragraph[0,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,99] enter:chunk-text[35,98] enter:data[35,50] exit:data[35,50] enter:data[50,69] exit:data[50,69] enter:data[69,83] exit:data[69,83] enter:data[83,98] exit:data[83,98] exit:chunk-text[35,98] exit:paragraph[35,99] end=99
```

## parses: tree

```
Root[0,99]
  children[0]: Paragraph[0,34]
    children[0]: LinkReference[0,3] name="ss" value="ẞ"
      children: Text[1,2] value="ẞ"
    children[1]: Text[3,8] value=" and "
    children[2]: LinkReference[8,16] name="strasse" value="Straße"
      children: Text[9,15] value="Straße"
    children[3]: Text[16,21] value=" and "
    children[4]: LinkReference[21,24] name="ǆ" value="ǅ"
      children: Text[22,23] value="ǅ"
    children[5]: Text[24,29] value=" and "
    children[6]: LinkReference[29,32] name="fi" value="ﬁ"
      children: Text[30,31] value="ﬁ"
    children[7]: Text[32,33] value="."
  children[1]: Definition[35,50] name="ss" value="SS" url[41,49]
  children[2]: Definition[50,69] name="strasse" value="STRASSE" url[61,68]
  children[3]: Definition[69,83] name="ǆ" value="Ǆ" url[74,82]
  children[4]: Definition[83,99] name="fi" value="FI" url[89,98]
```

## prints {"mode":"beautify"}: code

```
[ẞ] and [Straße] and [ǅ] and [ﬁ].

[SS]: /sharp-s

[STRASSE]: /street

[Ǆ]: /digraph

[FI]: /ligature
```

## prints {"mode":"copy"}: code

```
[ẞ] and [Straße] and [ǅ] and [ﬁ].

[SS]: /sharp-s
[STRASSE]: /street
[Ǆ]: /digraph
[FI]: /ligature

```
