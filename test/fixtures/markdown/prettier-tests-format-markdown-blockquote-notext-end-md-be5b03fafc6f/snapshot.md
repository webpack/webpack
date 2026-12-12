## tokenizes: tokens

```
enter:block-quote[0,357] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,18] enter:code-text[12,18] enter:code-text-sequence[12,13] exit:code-text-sequence[12,13] enter:code-text-data[13,17] exit:code-text-data[13,17] enter:code-text-sequence[17,18] exit:code-text-sequence[17,18] exit:code-text[12,18] exit:chunk-text[12,18] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:block-quote-prefix[20,22] exit:block-quote-prefix[20,22] enter:chunk-text[22,25] enter:emphasis[22,25] enter:attention-sequence[22,23] exit:attention-sequence[22,23] enter:chunk-text[23,24] enter:data[23,24] exit:data[23,24] exit:chunk-text[23,24] enter:attention-sequence[24,25] exit:attention-sequence[24,25] exit:emphasis[22,25] exit:chunk-text[22,25] enter:block-quote-prefix[26,27] exit:block-quote-prefix[26,27] enter:chunk-text[27,32] enter:data[27,29] exit:data[27,29] enter:code-text[29,32] enter:code-text-sequence[29,30] exit:code-text-sequence[29,30] enter:code-text-data[30,31] exit:code-text-data[30,31] enter:code-text-sequence[31,32] exit:code-text-sequence[31,32] exit:code-text[29,32] exit:chunk-text[27,32] enter:block-quote-prefix[33,34] exit:block-quote-prefix[33,34] enter:chunk-text[34,39] enter:data[34,36] exit:data[34,36] enter:code-text[36,39] enter:code-text-sequence[36,37] exit:code-text-sequence[36,37] enter:code-text-data[37,38] exit:code-text-data[37,38] enter:code-text-sequence[38,39] exit:code-text-sequence[38,39] exit:code-text[36,39] exit:chunk-text[34,39] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:block-quote-prefix[41,43] exit:block-quote-prefix[41,43] enter:chunk-text[43,46] enter:emphasis[43,46] enter:attention-sequence[43,44] exit:attention-sequence[43,44] enter:chunk-text[44,45] enter:data[44,45] exit:data[44,45] exit:chunk-text[44,45] enter:attention-sequence[45,46] exit:attention-sequence[45,46] exit:emphasis[43,46] exit:chunk-text[43,46] enter:block-quote-prefix[47,48] exit:block-quote-prefix[47,48] enter:chunk-text[48,55] enter:data[48,55] exit:data[48,55] exit:chunk-text[48,55] enter:block-quote-prefix[56,57] exit:block-quote-prefix[56,57] enter:chunk-text[57,68] enter:data[57,59] exit:data[57,59] enter:code-text[59,62] enter:code-text-sequence[59,60] exit:code-text-sequence[59,60] enter:code-text-data[60,61] exit:code-text-data[60,61] enter:code-text-sequence[61,62] exit:code-text-sequence[61,62] exit:code-text[59,62] enter:data[62,65] exit:data[62,65] enter:code-text[65,68] enter:code-text-sequence[65,66] exit:code-text-sequence[65,66] enter:code-text-data[66,67] exit:code-text-data[66,67] enter:code-text-sequence[67,68] exit:code-text-sequence[67,68] exit:code-text[65,68] exit:chunk-text[57,68] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:line-ending-blank[70,71] exit:line-ending-blank[70,71] enter:block-quote-prefix[71,73] exit:block-quote-prefix[71,73] enter:chunk-text[73,126] enter:data[73,126] exit:data[73,126] exit:chunk-text[73,126] enter:block-quote-prefix[127,129] exit:block-quote-prefix[127,129] enter:chunk-text[129,190] enter:data[129,190] exit:data[129,190] exit:chunk-text[129,190] enter:block-quote-prefix[191,193] exit:block-quote-prefix[191,193] enter:chunk-text[193,213] enter:data[193,206] exit:data[193,206] enter:code-text[206,213] enter:code-text-sequence[206,207] exit:code-text-sequence[206,207] enter:code-text-data[207,212] exit:code-text-data[207,212] enter:code-text-sequence[212,213] exit:code-text-sequence[212,213] exit:code-text[206,213] exit:chunk-text[193,213] enter:line-ending-blank[214,215] exit:line-ending-blank[214,215] enter:block-quote-prefix[215,217] exit:block-quote-prefix[215,217] enter:chunk-text[217,267] enter:data[217,245] exit:data[217,245] enter:data[245,267] exit:data[245,267] exit:chunk-text[217,267] enter:block-quote-prefix[268,270] exit:block-quote-prefix[268,270] enter:chunk-text[270,333] enter:data[270,333] exit:data[270,333] exit:chunk-text[270,333] enter:block-quote-prefix[334,336] exit:block-quote-prefix[334,336] enter:chunk-text[336,356] enter:data[336,349] exit:data[336,349] enter:code-text[349,356] enter:code-text-sequence[349,350] exit:code-text-sequence[349,350] enter:code-text-data[350,355] exit:code-text-data[350,355] enter:code-text-sequence[355,356] exit:code-text-sequence[355,356] exit:code-text[349,356] exit:chunk-text[336,356] exit:block-quote[0,357] end=357
```

## parses: tree

```
Root[0,357]
  children[0]: Blockquote[0,19]
    children: Paragraph[2,19]
      children[0]: Text[2,9] value="[!NOTE]"
      children[1]: Text[9,10] value="\n"
      children[2]: InlineCode[12,18] value="DOOM"
  children[1]: Blockquote[20,40]
    children[0]: Paragraph[22,26]
      children: Emphasis[22,25] underscore
        children: Text[23,24] value="b"
    children[1]: Blockquote[27,40]
      children: Paragraph[29,40]
        children[0]: InlineCode[29,32] value="A"
        children[1]: Text[32,33] value="\n"
        children[2]: InlineCode[36,39] value="B"
  children[2]: Blockquote[41,69]
    children[0]: Paragraph[43,47]
      children: Emphasis[43,46]
        children: Text[44,45] value="a"
    children[1]: Blockquote[48,69]
      children[0]: Heading[50,56] value=1
        children: Text[52,55] value="foo"
      children[1]: Paragraph[59,69]
        children[0]: InlineCode[59,62] value="a"
        children[1]: Text[62,65] value=" > "
        children[2]: InlineCode[65,68] value="b"
  children[3]: Blockquote[71,214]
    children: Paragraph[73,214]
      children[0]: Text[73,104] value="This is a quote with an italic "
      children[1]: Emphasis[104,152] underscore
        children[0]: Text[105,126] value="across multuple lines"
        children[1]: Text[126,127] value="\n"
        children[2]: Text[129,151] value="which should just work"
      children[2]: Text[152,190] value=". So make sure there is no > if we set"
      children[3]: Text[190,191] value="\n"
      children[4]: Text[193,206] value="proseWrap to "
      children[5]: InlineCode[206,213] value="never"
  children[4]: Blockquote[215,357]
    children: Paragraph[217,357]
      children[0]: Text[217,245] value="This is a quote with a link "
      children[1]: Link[245,295] url[294,294]
        children[0]: Text[246,267] value="across multuple lines"
        children[1]: Text[267,268] value="\n"
        children[2]: Text[270,292] value="which should just work"
      children[2]: Text[295,333] value=". So make sure there is no > if we set"
      children[3]: Text[333,334] value="\n"
      children[4]: Text[336,349] value="proseWrap to "
      children[5]: InlineCode[349,356] value="never"
```

## prints {"mode":"beautify"}: code

```
> [!NOTE]
> `DOOM`

> _b_
>
> > `A`
> > `B`

> *a*
>
> > # foo
> >
> > `a` > `b`

> This is a quote with an italic _across multuple lines
> which should just work_. So make sure there is no > if we set
> proseWrap to `never`

> This is a quote with a link [across multuple lines
> which should just work](<>). So make sure there is no > if we set
> proseWrap to `never`
```

## prints {"mode":"copy"}: code

```
> [!NOTE]
> `DOOM`

> _b_
>> `A`
>> `B`

> *a*
>> # foo
>> `a` > `b`


> This is a quote with an italic _across multuple lines
> which should just work_. So make sure there is no > if we set
> proseWrap to `never`

> This is a quote with a link [across multuple lines
> which should just work](). So make sure there is no > if we set
> proseWrap to `never`

```
