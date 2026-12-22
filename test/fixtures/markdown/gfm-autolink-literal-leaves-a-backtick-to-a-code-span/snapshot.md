## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:data[0,8] exit:data[0,8] enter:code-text[8,13] enter:code-text-sequence[8,9] exit:code-text-sequence[8,9] enter:code-text-data[9,12] exit:code-text-data[9,12] enter:code-text-sequence[12,13] exit:code-text-sequence[12,13] exit:code-text[8,13] enter:data[13,14] exit:data[13,14] enter:data[14,15] exit:data[14,15] enter:data[15,17] exit:data[15,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,38] enter:chunk-text[19,37] enter:data[19,28] exit:data[19,28] enter:code-text[28,31] enter:code-text-sequence[28,29] exit:code-text-sequence[28,29] enter:code-text-data[29,30] exit:code-text-data[29,30] enter:code-text-sequence[30,31] exit:code-text-sequence[30,31] exit:code-text[28,31] enter:data[31,34] exit:data[31,34] enter:data[34,35] exit:data[34,35] enter:data[35,37] exit:data[35,37] exit:chunk-text[19,37] exit:paragraph[19,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,58] enter:chunk-text[39,57] enter:data[39,47] exit:data[39,47] enter:code-text[47,50] enter:code-text-sequence[47,48] exit:code-text-sequence[47,48] enter:code-text-data[48,49] exit:code-text-data[48,49] enter:code-text-sequence[49,50] exit:code-text-sequence[49,50] exit:code-text[47,50] enter:link[50,57] enter:label-link[50,55] enter:label-marker[50,51] exit:label-marker[50,51] enter:label-text[51,54] enter:chunk-text[51,54] enter:code-text[51,54] enter:code-text-sequence[51,52] exit:code-text-sequence[51,52] enter:code-text-data[52,53] exit:code-text-data[52,53] enter:code-text-sequence[53,54] exit:code-text-sequence[53,54] exit:code-text[51,54] exit:chunk-text[51,54] exit:label-text[51,54] enter:label-marker[54,55] exit:label-marker[54,55] exit:label-link[50,55] enter:resource[55,57] enter:resource-destination[56,56] exit:resource-destination[56,56] exit:resource[55,57] exit:link[50,57] exit:chunk-text[39,57] exit:paragraph[39,58] end=58
```

## parses: tree

```
Root[0,58]
  children[0]: Paragraph[0,18]
    children[0]: Text[0,8] value="~http://"
    children[1]: InlineCode[8,13] value=" ~~"
    children[2]: Text[13,14] value="a"
    children[3]: Text[14,15] value="`"
    children[4]: Text[15,17] value="~~"
  children[1]: Paragraph[19,38]
    children[0]: Text[19,28] value="~~http://"
    children[1]: InlineCode[28,31] value=" "
    children[2]: Text[31,34] value=" ~~"
    children[3]: Text[34,35] value="`"
    children[4]: Text[35,37] value="~~"
  children[2]: Paragraph[39,58]
    children[0]: Text[39,47] value="[http://"
    children[1]: InlineCode[47,50] value=" "
    children[2]: Link[50,57] url[56,56]
      children: InlineCode[51,54] value="a"
```

## prints {"mode":"beautify"}: code

```
~http://`  ~~ `a`~~

~~http://` ` ~~`~~

[http://` `[`a`](<>)
```

## prints {"mode":"copy"}: code

```
~http://` ~~`a`~~

~~http://` ` ~~`~~

[http://` `[`a`]()

```
