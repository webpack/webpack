## tokenizes: tokens

```
enter:block-quote[0,185] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,15] enter:data[2,15] exit:data[2,15] exit:chunk-text[2,15] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:block-quote-prefix[17,19] exit:block-quote-prefix[17,19] enter:chunk-text[19,38] enter:data[19,38] exit:data[19,38] exit:chunk-text[19,38] enter:chunk-text[39,52] enter:data[39,52] exit:data[39,52] exit:chunk-text[39,52] enter:chunk-text[53,59] enter:data[53,59] exit:data[53,59] exit:chunk-text[53,59] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:block-quote-prefix[61,63] exit:block-quote-prefix[61,63] enter:chunk-text[63,74] enter:data[63,74] exit:data[63,74] exit:chunk-text[63,74] enter:block-quote-prefix[75,77] exit:block-quote-prefix[75,77] enter:chunk-text[77,93] enter:data[77,93] exit:data[77,93] exit:chunk-text[77,93] enter:line-ending-blank[94,95] exit:line-ending-blank[94,95] enter:block-quote-prefix[95,97] exit:block-quote-prefix[95,97] enter:chunk-text[97,108] enter:data[97,108] exit:data[97,108] exit:chunk-text[97,108] enter:block-quote-prefix[109,111] exit:block-quote-prefix[109,111] enter:chunk-text[111,114] enter:data[111,114] exit:data[111,114] exit:chunk-text[111,114] enter:block-quote-prefix[115,117] exit:block-quote-prefix[115,117] enter:chunk-text[117,143] enter:data[117,143] exit:data[117,143] exit:chunk-text[117,143] enter:line-ending-blank[144,145] exit:line-ending-blank[144,145] enter:block-quote-prefix[145,146] exit:block-quote-prefix[145,146] enter:chunk-text[146,151] enter:data[146,151] exit:data[146,151] exit:chunk-text[146,151] enter:block-quote-prefix[152,154] exit:block-quote-prefix[152,154] enter:chunk-text[154,159] enter:data[154,159] exit:data[154,159] exit:chunk-text[154,159] enter:block-quote-prefix[160,161] exit:block-quote-prefix[160,161] enter:chunk-text[161,177] enter:data[161,177] exit:data[161,177] exit:chunk-text[161,177] enter:chunk-text[178,184] enter:data[178,184] exit:data[178,184] exit:chunk-text[178,184] exit:block-quote[0,185] end=185
```

## parses: tree

```
Root[0,185]
  children[0]: Blockquote[0,16]
    children: Paragraph[2,16]
      children: Text[2,15] value="a block quote"
  children[1]: Blockquote[17,60]
    children: Paragraph[19,60]
      children[0]: Text[19,38] value="Another block quote"
      children[1]: Text[38,39] value="\n"
      children[2]: Text[39,52] value="with two lazy"
      children[3]: Text[52,53] value="\n"
      children[4]: Text[53,59] value="lines."
  children[2]: Blockquote[61,94]
    children[0]: Paragraph[63,75]
      children: Text[63,74] value="Block quote"
    children[1]: Heading[77,94] value=1
      children: Text[79,93] value="with a heading"
  children[3]: Blockquote[95,144]
    children[0]: Paragraph[97,109]
      children: Text[97,108] value="Block quote"
    children[1]: Code[111,144] value="with unclosed fenced code.\n"
  children[4]: Blockquote[145,185]
    children: Paragraph[146,185]
      children[0]: Text[146,151] value="Block"
      children[1]: Text[151,152] value="\n"
      children[2]: Text[154,159] value="quote"
      children[3]: Text[159,160] value="\n"
      children[4]: Text[161,177] value="with and without"
      children[5]: Text[177,178] value="\n"
      children[6]: Text[178,184] value="space."
```

## prints {"mode":"beautify"}: code

````
> a block quote

> Another block quote
> with two lazy
> lines.

> Block quote
>
> # with a heading

> Block quote
>
> ```
> with unclosed fenced code.
> ```

> Block
> quote
> with and without
> space.
````

## prints {"mode":"copy"}: code

````
> a block quote

> Another block quote
with two lazy
lines.

> Block quote
> # with a heading

> Block quote
> ```
> with unclosed fenced code.

>Block
> quote
>with and without
space.

````
