## tokenizes: tokens

```
enter:paragraph[0,52] enter:chunk-text[0,51] enter:emphasis[0,7] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,6] enter:data[1,6] exit:data[1,6] exit:chunk-text[1,6] enter:attention-sequence[6,7] exit:attention-sequence[6,7] exit:emphasis[0,7] enter:data[7,8] exit:data[7,8] enter:data[8,13] exit:data[8,13] enter:emphasis[13,42] enter:attention-sequence[13,14] exit:attention-sequence[13,14] enter:chunk-text[14,41] enter:data[14,19] exit:data[14,19] enter:data[19,24] exit:data[19,24] enter:data[24,33] exit:data[24,33] enter:data[33,41] exit:data[33,41] exit:chunk-text[14,41] enter:attention-sequence[41,42] exit:attention-sequence[41,42] exit:emphasis[13,42] enter:data[42,43] exit:data[42,43] enter:data[43,51] exit:data[43,51] exit:chunk-text[0,51] exit:paragraph[0,52] enter:line-ending-blank[52,53] exit:line-ending-blank[52,53] enter:paragraph[53,109] enter:chunk-text[53,108] enter:data[53,63] exit:data[53,63] enter:data[63,70] exit:data[63,70] enter:data[70,75] exit:data[70,75] enter:data[75,80] exit:data[75,80] enter:data[80,89] exit:data[80,89] enter:data[89,100] exit:data[89,100] enter:data[100,108] exit:data[100,108] exit:chunk-text[53,108] exit:paragraph[53,109] enter:line-ending-blank[109,110] exit:line-ending-blank[109,110] enter:paragraph[110,125] enter:chunk-text[110,124] enter:data[110,124] exit:data[110,124] exit:chunk-text[110,124] exit:paragraph[110,125] end=125
```

## parses: tree

```
Root[0,125]
  children[0]: Paragraph[0,52]
    children[0]: Emphasis[0,7]
      children: Text[1,6] value="first"
    children[1]: Text[7,13] value=" [foo "
    children[2]: Emphasis[13,42]
      children[0]: Text[14,19] value="[bar "
      children[1]: LinkReference[19,32] name="target" value="target"
        children: Text[20,23] value="baz"
      children[2]: Text[32,33] value="]"
      children[3]: LinkReference[33,41] name="target" value="target"
        children: Text[34,40] value="target"
    children[3]: Text[42,43] value="]"
    children[4]: LinkReference[43,51] name="target" value="target"
      children: Text[44,50] value="target"
  children[1]: Paragraph[53,109]
    children[0]: Text[53,75] value="~~first~~ [foo ~~[bar "
    children[1]: LinkReference[75,88] name="target" value="target"
      children: Text[76,79] value="baz"
    children[2]: Text[88,89] value="]"
    children[3]: LinkReference[89,97] name="target" value="target"
      children: Text[90,96] value="target"
    children[4]: Text[97,100] value="~~]"
    children[5]: LinkReference[100,108] name="target" value="target"
      children: Text[101,107] value="target"
  children[2]: Definition[110,125] name="target" value="target" url[120,124]
```

## prints {"mode":"beautify"}: code

```
*first* [foo *[bar [baz][target]][target]*][target]

~~first~~ [foo ~~[bar [baz][target]][target]~~][target]

[target]: /uri
```

## prints {"mode":"copy"}: code

```
*first* [foo *[bar [baz][target]][target]*][target]

~~first~~ [foo ~~[bar [baz][target]][target]~~][target]

[target]: /uri

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,125]
  children[0]: Paragraph[0,52]
    children[0]: Emphasis[0,7]
      children: Text[1,6] value="first"
    children[1]: Text[7,13] value=" [foo "
    children[2]: Emphasis[13,42]
      children[0]: Text[14,19] value="[bar "
      children[1]: LinkReference[19,32] name="target" value="target"
        children: Text[20,23] value="baz"
      children[2]: Text[32,33] value="]"
      children[3]: LinkReference[33,41] name="target" value="target"
        children: Text[34,40] value="target"
    children[3]: Text[42,43] value="]"
    children[4]: LinkReference[43,51] name="target" value="target"
      children: Text[44,50] value="target"
  children[1]: Paragraph[53,109]
    children[0]: Delete[53,62]
      children: Text[55,60] value="first"
    children[1]: Text[62,68] value=" [foo "
    children[2]: Delete[68,99]
      children[0]: Text[70,75] value="[bar "
      children[1]: LinkReference[75,88] name="target" value="target"
        children: Text[76,79] value="baz"
      children[2]: Text[88,89] value="]"
      children[3]: LinkReference[89,97] name="target" value="target"
        children: Text[90,96] value="target"
    children[3]: Text[99,100] value="]"
    children[4]: LinkReference[100,108] name="target" value="target"
      children: Text[101,107] value="target"
  children[2]: Definition[110,125] name="target" value="target" url[120,124]
```
