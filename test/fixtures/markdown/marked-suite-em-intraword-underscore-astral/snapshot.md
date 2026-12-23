## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,17] enter:chunk-text[9,16] enter:data[9,16] exit:data[9,16] exit:chunk-text[9,16] exit:paragraph[9,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,26] enter:chunk-text[18,25] enter:data[18,25] exit:data[18,25] exit:chunk-text[18,25] exit:paragraph[18,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,38] enter:chunk-text[27,37] enter:data[27,37] exit:data[27,37] exit:chunk-text[27,37] exit:paragraph[27,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,49] enter:chunk-text[39,48] enter:data[39,48] exit:data[39,48] exit:chunk-text[39,48] exit:paragraph[39,49] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:paragraph[50,59] enter:chunk-text[50,58] enter:data[50,53] exit:data[50,53] enter:emphasis[53,58] enter:attention-sequence[53,54] exit:attention-sequence[53,54] enter:chunk-text[54,57] enter:data[54,57] exit:data[54,57] exit:chunk-text[54,57] enter:attention-sequence[57,58] exit:attention-sequence[57,58] exit:emphasis[53,58] exit:chunk-text[50,58] exit:paragraph[50,59] end=59
```

## parses: tree

```
Root[0,59]
  children[0]: Paragraph[0,8]
    children: Text[0,7] value="𝐀_foo_"
  children[1]: Paragraph[9,17]
    children: Text[9,16] value="𠀀_foo_"
  children[2]: Paragraph[18,26]
    children: Text[18,25] value="𝟏_foo_"
  children[3]: Paragraph[27,38]
    children: Text[27,37] value="foo𝐀_bar_"
  children[4]: Paragraph[39,49]
    children: Text[39,48] value="𝐀__foo__"
  children[5]: Paragraph[50,59]
    children[0]: Text[50,53] value="𝐀 "
    children[1]: Emphasis[53,58] underscore
      children: Text[54,57] value="foo"
```

## prints {"mode":"beautify"}: code

```
𝐀_foo_

𠀀_foo_

𝟏_foo_

foo𝐀_bar_

𝐀__foo__

𝐀 _foo_
```

## prints {"mode":"copy"}: code

```
𝐀_foo_

𠀀_foo_

𝟏_foo_

foo𝐀_bar_

𝐀__foo__

𝐀 _foo_

```
