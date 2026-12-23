## tokenizes: tokens

```
enter:block-quote[0,167] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,17] enter:data[12,17] exit:data[12,17] exit:chunk-text[12,17] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:block-quote-prefix[21,23] exit:block-quote-prefix[21,23] enter:chunk-text[23,28] enter:data[23,28] exit:data[23,28] exit:chunk-text[23,28] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:block-quote-prefix[30,32] exit:block-quote-prefix[30,32] enter:chunk-text[32,35] enter:data[32,35] exit:data[32,35] exit:chunk-text[32,35] enter:block-quote-prefix[36,38] exit:block-quote-prefix[36,38] enter:chunk-text[38,43] enter:data[38,43] exit:data[38,43] exit:chunk-text[38,43] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:block-quote-prefix[46,48] exit:block-quote-prefix[46,48] enter:chunk-text[48,51] enter:data[48,51] exit:data[48,51] exit:chunk-text[48,51] enter:block-quote-prefix[53,55] exit:block-quote-prefix[53,55] enter:chunk-text[55,60] enter:data[55,60] exit:data[55,60] exit:chunk-text[55,60] enter:line-ending-blank[61,62] exit:line-ending-blank[61,62] enter:block-quote-prefix[64,66] exit:block-quote-prefix[64,66] enter:chunk-text[66,69] enter:data[66,69] exit:data[66,69] exit:chunk-text[66,69] enter:block-quote-prefix[72,74] exit:block-quote-prefix[72,74] enter:chunk-text[74,79] enter:data[74,79] exit:data[74,79] exit:chunk-text[74,79] enter:line-ending-blank[80,81] exit:line-ending-blank[80,81] enter:block-quote-prefix[81,83] exit:block-quote-prefix[81,83] enter:chunk-text[83,89] enter:data[83,89] exit:data[83,89] exit:chunk-text[83,89] enter:line-ending-blank[90,91] exit:line-ending-blank[90,91] enter:block-quote-prefix[92,94] exit:block-quote-prefix[92,94] enter:chunk-text[94,100] enter:data[94,100] exit:data[94,100] exit:chunk-text[94,100] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:block-quote-prefix[104,106] exit:block-quote-prefix[104,106] enter:chunk-text[106,112] enter:data[106,112] exit:data[106,112] exit:chunk-text[106,112] enter:line-ending-blank[113,114] exit:line-ending-blank[113,114] enter:block-quote-prefix[114,116] exit:block-quote-prefix[114,116] enter:chunk-text[116,119] enter:data[116,119] exit:data[116,119] exit:chunk-text[116,119] enter:block-quote-prefix[120,122] exit:block-quote-prefix[120,122] enter:chunk-text[122,128] enter:data[122,128] exit:data[122,128] exit:chunk-text[122,128] enter:line-ending-blank[129,130] exit:line-ending-blank[129,130] enter:block-quote-prefix[131,133] exit:block-quote-prefix[131,133] enter:chunk-text[133,136] enter:data[133,136] exit:data[133,136] exit:chunk-text[133,136] enter:block-quote-prefix[138,140] exit:block-quote-prefix[138,140] enter:chunk-text[140,146] enter:data[140,146] exit:data[140,146] exit:chunk-text[140,146] enter:line-ending-blank[147,148] exit:line-ending-blank[147,148] enter:block-quote-prefix[150,152] exit:block-quote-prefix[150,152] enter:chunk-text[152,155] enter:data[152,155] exit:data[152,155] exit:chunk-text[152,155] enter:block-quote-prefix[158,160] exit:block-quote-prefix[158,160] enter:chunk-text[160,166] enter:data[160,166] exit:data[160,166] exit:chunk-text[160,166] exit:block-quote[0,167] end=167
```

## parses: tree

```
Root[0,167]
  children[0]: Blockquote[0,8]
    children: Code[1,8] value="  test\n" indented
  children[1]: Blockquote[9,18]
    children: Code[11,18] value=" test\n" indented
  children[2]: Blockquote[19,29]
    children: Code[23,29] value="test\n" indented
  children[3]: Blockquote[30,44]
    children[0]: ThematicBreak[32,36]
    children[1]: Code[37,44] value="  test\n" indented
  children[4]: Blockquote[45,61]
    children[0]: ThematicBreak[48,52]
    children[1]: Code[54,61] value=" test\n" indented
  children[5]: Blockquote[62,80]
    children[0]: ThematicBreak[66,70]
    children[1]: Code[74,80] value="test\n" indented
  children[6]: Blockquote[81,90]
    children: Code[82,90] value="  \ttest\n" indented
  children[7]: Blockquote[91,101]
    children: Code[93,101] value=" \ttest\n" indented
  children[8]: Blockquote[102,113]
    children: Code[106,113] value="\ttest\n" indented
  children[9]: Blockquote[114,129]
    children[0]: ThematicBreak[116,120]
    children[1]: Code[121,129] value="  \ttest\n" indented
  children[10]: Blockquote[130,147]
    children[0]: ThematicBreak[133,137]
    children[1]: Code[139,147] value=" \ttest\n" indented
  children[11]: Blockquote[148,167]
    children[0]: ThematicBreak[152,156]
    children[1]: Code[160,167] value="\ttest\n" indented
```

## prints {"mode":"beautify"}: code

```
>       test

>      test

>     test

> ***
>
>       test

> ***
>
>      test

> ***
>
>     test

>       	test

>      	test

>     	test

> ***
>
>       	test

> ***
>
>      	test

> ***
>
>     	test
```

## prints {"mode":"copy"}: code

```
>		test

 >		test

  >		test

> ---
>		test

 > ---
 >		test

  > ---
  >		test

>			test

 >			test

  >			test

> ---
>			test

 > ---
 >			test

  > ---
  >			test

```
