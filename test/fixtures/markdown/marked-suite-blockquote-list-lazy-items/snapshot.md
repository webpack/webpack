## tokenizes: tokens

```
enter:block-quote[0,22] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[6,10] enter:data[6,10] exit:data[6,10] exit:chunk-text[6,10] enter:block-quote-prefix[11,13] exit:block-quote-prefix[11,13] enter:chunk-text[13,16] enter:data[13,16] exit:data[13,16] exit:chunk-text[13,16] enter:chunk-text[17,21] enter:data[17,21] exit:data[17,21] exit:chunk-text[17,21] exit:block-quote[0,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:thematic-break[23,27] exit:thematic-break[23,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:block-quote[28,60] enter:block-quote-prefix[28,30] exit:block-quote-prefix[28,30] enter:chunk-text[30,33] enter:data[30,33] exit:data[30,33] exit:chunk-text[30,33] enter:block-quote-prefix[34,36] exit:block-quote-prefix[34,36] enter:chunk-text[36,39] enter:data[36,39] exit:data[36,39] exit:chunk-text[36,39] enter:chunk-text[40,46] enter:data[40,46] exit:data[40,46] exit:chunk-text[40,46] enter:block-quote-prefix[47,49] exit:block-quote-prefix[47,49] enter:chunk-text[49,52] enter:data[49,52] exit:data[49,52] exit:chunk-text[49,52] enter:chunk-text[53,59] enter:data[53,59] exit:data[53,59] exit:chunk-text[53,59] exit:block-quote[28,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:thematic-break[61,65] exit:thematic-break[61,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:block-quote[66,90] enter:block-quote-prefix[66,68] exit:block-quote-prefix[66,68] enter:chunk-text[68,72] enter:data[68,72] exit:data[68,72] exit:chunk-text[68,72] enter:chunk-text[73,77] enter:data[73,77] exit:data[73,77] exit:chunk-text[73,77] enter:block-quote-prefix[78,80] exit:block-quote-prefix[78,80] enter:chunk-text[80,84] enter:data[80,84] exit:data[80,84] exit:chunk-text[80,84] enter:chunk-text[85,89] enter:data[85,89] exit:data[85,89] exit:chunk-text[85,89] exit:block-quote[66,90] enter:line-ending-blank[90,91] exit:line-ending-blank[90,91] enter:thematic-break[91,95] exit:thematic-break[91,95] enter:line-ending-blank[95,96] exit:line-ending-blank[95,96] enter:block-quote[96,118] enter:block-quote-prefix[96,98] exit:block-quote-prefix[96,98] enter:chunk-text[98,101] enter:data[98,101] exit:data[98,101] exit:chunk-text[98,101] enter:chunk-text[102,106] enter:data[102,106] exit:data[102,106] exit:chunk-text[102,106] enter:block-quote-prefix[107,109] exit:block-quote-prefix[107,109] enter:chunk-text[109,117] enter:data[109,117] exit:data[109,117] exit:chunk-text[109,117] exit:block-quote[96,118] end=118
```

## parses: tree

```
Root[0,118]
  children[0]: Blockquote[0,22]
    children: List[2,22]
      children[0]: ListItem[2,11]
        children: Paragraph[4,11]
          children[0]: Text[4,5] value="a"
          children[1]: Text[5,6] value="\n"
          children[2]: Text[6,10] value="lazy"
      children[1]: ListItem[13,22]
        children: Paragraph[15,22]
          children[0]: Text[15,16] value="b"
          children[1]: Text[16,17] value="\n"
          children[2]: Text[17,21] value="lazy"
  children[1]: ThematicBreak[23,27]
  children[2]: Blockquote[28,60]
    children: List[30,60]
      children[0]: ListItem[30,34]
        children: Paragraph[32,34]
          children: Text[32,33] value="a"
      children[1]: ListItem[36,47]
        children: Paragraph[38,47]
          children[0]: Text[38,39] value="b"
          children[1]: Text[39,40] value="\n"
          children[2]: Text[40,46] value="lazy-b"
      children[2]: ListItem[49,60]
        children: Paragraph[51,60]
          children[0]: Text[51,52] value="c"
          children[1]: Text[52,53] value="\n"
          children[2]: Text[53,59] value="lazy-c"
  children[3]: ThematicBreak[61,65]
  children[4]: Blockquote[66,90]
    children: List[68,90] value=1 ordered
      children[0]: ListItem[68,78]
        children: Paragraph[71,78]
          children[0]: Text[71,72] value="a"
          children[1]: Text[72,73] value="\n"
          children[2]: Text[73,77] value="lazy"
      children[1]: ListItem[80,90]
        children: Paragraph[83,90]
          children[0]: Text[83,84] value="b"
          children[1]: Text[84,85] value="\n"
          children[2]: Text[85,89] value="lazy"
  children[5]: ThematicBreak[91,95]
  children[6]: Blockquote[96,118]
    children: List[98,118]
      children: ListItem[98,118]
        children[0]: Paragraph[100,107]
          children[0]: Text[100,101] value="a"
          children[1]: Text[101,102] value="\n"
          children[2]: Text[102,106] value="lazy"
        children[1]: List[109,118]
          children: ListItem[109,118]
            children: Paragraph[111,118]
              children: Text[111,117] value="nested"
```

## prints {"mode":"beautify"}: code

```
> - a
>   lazy
> - b
>   lazy

***

> - a
> - b
>   lazy-b
> - c
>   lazy-c

***

> 1. a
>    lazy
> 2. b
>    lazy

***

> - a
>   lazy
>   - nested
```

## prints {"mode":"copy"}: code

```
> - a
lazy
> - b
lazy

---

> - a
> - b
lazy-b
> - c
lazy-c

---

> 1. a
lazy
> 2. b
lazy

---

> - a
lazy
>	- nested

```
