## tokenizes: tokens

```
enter:block-quote[0,15] enter:block-quote-prefix[0,1] exit:block-quote-prefix[0,1] enter:chunk-text[1,6] enter:data[1,6] exit:data[1,6] exit:chunk-text[1,6] enter:block-quote-prefix[7,8] exit:block-quote-prefix[7,8] enter:block-quote-prefix[9,10] exit:block-quote-prefix[9,10] enter:chunk-text[10,14] enter:data[10,11] exit:data[10,11] enter:emphasis[11,14] enter:attention-sequence[11,12] exit:attention-sequence[11,12] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] enter:attention-sequence[13,14] exit:attention-sequence[13,14] exit:emphasis[11,14] exit:chunk-text[10,14] exit:block-quote[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,21] enter:chunk-text[16,20] enter:data[16,17] exit:data[16,17] enter:emphasis[17,20] enter:attention-sequence[17,18] exit:attention-sequence[17,18] enter:chunk-text[18,19] enter:data[18,19] exit:data[18,19] exit:chunk-text[18,19] enter:attention-sequence[19,20] exit:attention-sequence[19,20] exit:emphasis[17,20] exit:chunk-text[16,20] exit:paragraph[16,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,60] enter:chunk-text[22,59] enter:data[22,23] exit:data[22,23] enter:strong[23,39] enter:attention-sequence[23,25] exit:attention-sequence[23,25] enter:chunk-text[25,37] enter:data[25,37] exit:data[25,37] exit:chunk-text[25,37] enter:attention-sequence[37,39] exit:attention-sequence[37,39] exit:strong[23,39] enter:data[39,40] exit:data[39,40] enter:emphasis[40,48] enter:attention-sequence[40,41] exit:attention-sequence[40,41] enter:chunk-text[41,47] enter:data[41,47] exit:data[41,47] exit:chunk-text[41,47] enter:attention-sequence[47,48] exit:attention-sequence[47,48] exit:emphasis[40,48] enter:data[48,56] exit:data[48,56] enter:emphasis[56,59] enter:attention-sequence[56,57] exit:attention-sequence[56,57] enter:chunk-text[57,58] enter:data[57,58] exit:data[57,58] exit:chunk-text[57,58] enter:attention-sequence[58,59] exit:attention-sequence[58,59] exit:emphasis[56,59] exit:chunk-text[22,59] exit:paragraph[22,60] end=60
```

## parses: tree

```
Root[0,60]
  children[0]: Blockquote[0,15]
    children[0]: Blockquote[1,7]
      children: Paragraph[2,7]
        children[0]: Text[2,3] value="*"
        children[1]: Emphasis[3,6]
          children: Text[4,5] value="#"
    children[1]: Paragraph[10,15]
      children[0]: Text[10,11] value="*"
      children[1]: Emphasis[11,14]
        children: Text[12,13] value="#"
  children[1]: Paragraph[16,21]
    children[0]: Text[16,17] value="*"
    children[1]: Emphasis[17,20]
      children: Text[18,19] value="#"
  children[2]: Paragraph[22,60]
    children[0]: Text[22,23] value="|"
    children[1]: Strong[23,39]
      children[0]: Text[25,28] value="#*|"
      children[1]: Text[28,29] value="\n"
      children[2]: Text[29,35] value="|----|"
      children[3]: Text[35,36] value="\n"
      children[4]: Text[36,37] value="|"
    children[2]: Text[39,40] value="#"
    children[3]: Emphasis[40,48]
      children[0]: Text[41,42] value="|"
      children[1]: Text[42,43] value="\n"
      children[2]: Text[43,47] value="|**#"
    children[4]: Text[48,49] value="\n"
    children[5]: Text[49,54] value="**#*|"
    children[6]: Text[54,55] value="\n"
    children[7]: Text[55,56] value="*"
    children[8]: Emphasis[56,59]
      children: Text[57,58] value="#"
```

## prints {"mode":"beautify"}: code

```
> > **#*
>
> **#*

**#*

|**#*|
|----|
|**#*|
|**#*
**#*|
**#*
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> > **#*
>
> **#*

**#*

| **#* |
| --- |
| **#* |
| **#* |
| **#* |
| **#* |
```

## prints {"mode":"copy"}: code

```
>>**#*
>
>**#*

**#*

|**#*|
|----|
|**#*|
|**#*
**#*|
**#*

```
