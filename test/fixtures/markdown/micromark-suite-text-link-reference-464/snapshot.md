## tokenizes: tokens

```
enter:paragraph[0,38] enter:chunk-text[0,37] enter:data[0,17] exit:data[0,17] enter:data[17,37] exit:data[17,37] exit:chunk-text[0,37] exit:paragraph[0,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,70] enter:chunk-text[39,70] enter:data[39,53] exit:data[39,53] enter:data[53,61] exit:data[53,61] enter:data[61,65] exit:data[61,65] enter:data[65,68] exit:data[65,68] enter:data[68,70] exit:data[68,70] exit:chunk-text[39,70] exit:paragraph[39,70] end=70
```

## parses: tree

```
Root[0,70]
  children[0]: Definition[0,17] name="©" value="©" url[5,16]
  children[1]: Definition[17,38] name="&amp;" value="&amp;" url[26,37]
  children[2]: Paragraph[39,70]
    children[0]: Text[39,54] value="Will it link? ["
    children[1]: Text[54,60] value="©"
    children[2]: Text[60,70] value="][], [&][]"
```

## prints {"mode":"beautify"}: code

```
[©]: example.com

[&amp;]: example.com

Will it link? [&copy;][], [&][]
```

## prints {"mode":"copy"}: code

```
[©]: example.com
[&amp;]: example.com

Will it link? [&copy;][], [&][]
```
