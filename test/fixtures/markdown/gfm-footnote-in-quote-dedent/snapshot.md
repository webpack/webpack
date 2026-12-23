## tokenizes: tokens

```
enter:block-quote[0,19] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,8] enter:data[2,8] exit:data[2,8] exit:chunk-text[2,8] enter:chunk-text[9,18] enter:data[9,18] exit:data[9,18] exit:chunk-text[9,18] exit:block-quote[0,19] enter:atx-heading[19,23] enter:atx-heading-sequence[19,20] exit:atx-heading-sequence[19,20] enter:atx-heading-text[21,22] enter:chunk-text[21,22] enter:data[21,22] exit:data[21,22] exit:chunk-text[21,22] exit:atx-heading-text[21,22] exit:atx-heading[19,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,29] enter:chunk-text[24,28] enter:data[24,28] exit:data[24,28] exit:chunk-text[24,28] exit:paragraph[24,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Blockquote[0,19]
    children: Paragraph[2,19]
      children[0]: Text[2,7] value="[^1]:"
      children[1]: Text[8,9] value="\n"
      children[2]: Text[13,18] value="> |a|"
  children[1]: Heading[19,23] value=1
    children: Text[21,22] value="h"
  children[2]: Paragraph[24,29]
    children: Text[24,28] value="[^1]"
```

## prints {"mode":"beautify"}: code

```
> [^1]:
> \> \|a\|

# h

[^1]
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> [^1]:

    > |a|

# h

[^1]
```

## prints {"mode":"copy"}: code

```
> [^1]: 
    > |a|
# h

[^1]

```
