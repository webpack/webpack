## tokenizes: tokens

```
enter:block-quote[0,173] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,15] enter:data[2,15] exit:data[2,15] exit:chunk-text[2,15] enter:block-quote-prefix[16,18] exit:block-quote-prefix[16,18] enter:chunk-text[18,31] enter:data[18,31] exit:data[18,31] exit:chunk-text[18,31] enter:block-quote-prefix[32,34] exit:block-quote-prefix[32,34] enter:chunk-text[34,47] enter:data[34,47] exit:data[34,47] exit:chunk-text[34,47] enter:chunk-text[48,58] enter:data[48,58] exit:data[48,58] exit:chunk-text[48,58] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:block-quote-prefix[60,62] exit:block-quote-prefix[60,62] enter:chunk-text[62,71] enter:data[62,71] exit:data[62,71] exit:chunk-text[62,71] enter:block-quote-prefix[72,74] exit:block-quote-prefix[72,74] enter:chunk-text[74,83] enter:data[74,83] exit:data[74,83] exit:chunk-text[74,83] enter:block-quote-prefix[84,86] exit:block-quote-prefix[84,86] enter:chunk-text[86,95] enter:data[86,95] exit:data[86,95] exit:chunk-text[86,95] enter:chunk-text[96,106] enter:data[96,106] exit:data[96,106] exit:chunk-text[96,106] enter:line-ending-blank[107,108] exit:line-ending-blank[107,108] enter:block-quote-prefix[108,110] exit:block-quote-prefix[108,110] enter:chunk-text[110,125] enter:data[110,125] exit:data[110,125] exit:chunk-text[110,125] enter:block-quote-prefix[126,128] exit:block-quote-prefix[126,128] enter:chunk-text[128,143] enter:data[128,143] exit:data[128,143] exit:chunk-text[128,143] enter:block-quote-prefix[144,146] exit:block-quote-prefix[144,146] enter:chunk-text[146,161] enter:data[146,161] exit:data[146,161] exit:chunk-text[146,161] enter:chunk-text[162,172] enter:data[162,172] exit:data[162,172] exit:chunk-text[162,172] exit:block-quote[0,173] end=173
```

## parses: tree

```
Root[0,173]
  children[0]: Blockquote[0,59]
    children: Paragraph[2,59]
      children[0]: Text[2,15] value="| abc | def |"
      children[1]: Text[15,16] value="\n"
      children[2]: Text[18,31] value="| --- | --- |"
      children[3]: Text[31,32] value="\n"
      children[4]: Text[34,47] value="| bar | baz |"
      children[5]: Text[47,48] value="\n"
      children[6]: Text[48,58] value="not quoted"
  children[1]: Blockquote[60,107]
    children: Paragraph[62,107]
      children[0]: Text[62,71] value="abc | def"
      children[1]: Text[71,72] value="\n"
      children[2]: Text[74,83] value="--- | ---"
      children[3]: Text[83,84] value="\n"
      children[4]: Text[86,95] value="bar | baz"
      children[5]: Text[95,96] value="\n"
      children[6]: Text[96,106] value="not quoted"
  children[2]: Blockquote[108,173]
    children: Blockquote[110,173]
      children: Paragraph[112,173]
        children[0]: Text[112,125] value="| abc | def |"
        children[1]: Text[125,126] value="\n"
        children[2]: Text[130,143] value="| --- | --- |"
        children[3]: Text[143,144] value="\n"
        children[4]: Text[148,161] value="| bar | baz |"
        children[5]: Text[161,162] value="\n"
        children[6]: Text[162,172] value="not quoted"
```

## prints {"mode":"beautify"}: code

```
> | abc | def |
> | --- | --- |
> | bar | baz |
> not quoted

> abc | def
> --- | ---
> bar | baz
> not quoted

> > | abc | def |
> > | --- | --- |
> > | bar | baz |
> > not quoted
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> | abc | def |
> | --- | --- |
> | bar | baz |

not quoted

> | abc | def |
> | --- | --- |
> | bar | baz |

not quoted

> > | abc | def |
> > | --- | --- |
> > | bar | baz |

not quoted
```

## prints {"mode":"copy"}: code

```
> | abc | def |
> | --- | --- |
> | bar | baz |
not quoted

> abc | def
> --- | ---
> bar | baz
not quoted

> > | abc | def |
> > | --- | --- |
> > | bar | baz |
not quoted

```
