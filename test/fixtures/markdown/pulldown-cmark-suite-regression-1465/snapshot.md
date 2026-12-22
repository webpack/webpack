## tokenizes: tokens

```
enter:paragraph[0,101] enter:chunk-text[0,100] enter:data[0,100] exit:data[0,100] exit:chunk-text[0,100] exit:paragraph[0,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:paragraph[102,111] enter:chunk-text[102,110] enter:emphasis[102,105] enter:attention-sequence[102,103] exit:attention-sequence[102,103] enter:chunk-text[103,104] enter:data[103,104] exit:data[103,104] exit:chunk-text[103,104] enter:attention-sequence[104,105] exit:attention-sequence[104,105] exit:emphasis[102,105] enter:data[105,106] exit:data[105,106] enter:emphasis[106,109] enter:attention-sequence[106,107] exit:attention-sequence[106,107] enter:chunk-text[107,108] enter:data[107,108] exit:data[107,108] exit:chunk-text[107,108] enter:attention-sequence[108,109] exit:attention-sequence[108,109] exit:emphasis[106,109] enter:data[109,110] exit:data[109,110] exit:chunk-text[102,110] exit:paragraph[102,111] enter:line-ending-blank[111,112] exit:line-ending-blank[111,112] enter:paragraph[112,121] enter:chunk-text[112,120] enter:emphasis[112,115] enter:attention-sequence[112,113] exit:attention-sequence[112,113] enter:chunk-text[113,114] enter:data[113,114] exit:data[113,114] exit:chunk-text[113,114] enter:attention-sequence[114,115] exit:attention-sequence[114,115] exit:emphasis[112,115] enter:data[115,116] exit:data[115,116] enter:emphasis[116,119] enter:attention-sequence[116,117] exit:attention-sequence[116,117] enter:chunk-text[117,118] enter:data[117,118] exit:data[117,118] exit:chunk-text[117,118] enter:attention-sequence[118,119] exit:attention-sequence[118,119] exit:emphasis[116,119] enter:data[119,120] exit:data[119,120] exit:chunk-text[112,120] exit:paragraph[112,121] end=121
```

## parses: tree

```
Root[0,121]
  children[0]: Paragraph[0,101]
    children[0]: Text[0,77] value="Both of these two paragraphs are structurally the same, but the first one has"
    children[1]: Text[77,78] value="\n"
    children[2]: Text[78,100] value="an unmatched asterisk."
  children[1]: Paragraph[102,111]
    children[0]: Emphasis[102,105] underscore
      children: Text[103,104] value="*"
    children[1]: Text[105,106] value="\n"
    children[2]: Emphasis[106,109]
      children: Text[107,108] value="{"
    children[3]: Text[109,110] value="{"
  children[2]: Paragraph[112,121]
    children[0]: Emphasis[112,115] underscore
      children: Text[113,114] value="x"
    children[1]: Text[115,116] value="\n"
    children[2]: Emphasis[116,119]
      children: Text[117,118] value="{"
    children[3]: Text[119,120] value="{"
```

## prints {"mode":"beautify"}: code

```
Both of these two paragraphs are structurally the same, but the first one has
an unmatched asterisk.

_*_
*{*{

_x_
*{*{
```

## prints {"mode":"copy"}: code

```
Both of these two paragraphs are structurally the same, but the first one has
an unmatched asterisk.

_*_
*{*{

_x_
*{*{

```
