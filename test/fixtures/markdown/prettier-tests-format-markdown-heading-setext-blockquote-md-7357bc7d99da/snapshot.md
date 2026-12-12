## tokenizes: tokens

```
enter:block-quote[0,79] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,14] enter:data[10,14] exit:data[10,14] exit:chunk-text[10,14] enter:block-quote-prefix[15,17] exit:block-quote-prefix[15,17] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:block-quote-prefix[22,24] exit:block-quote-prefix[22,24] enter:chunk-text[24,29] enter:data[24,29] exit:data[24,29] exit:chunk-text[24,29] enter:block-quote-prefix[30,32] exit:block-quote-prefix[30,32] enter:chunk-text[32,36] enter:data[32,36] exit:data[32,36] exit:chunk-text[32,36] enter:block-quote-prefix[37,39] exit:block-quote-prefix[37,39] enter:chunk-text[39,44] enter:data[39,44] exit:data[39,44] exit:chunk-text[39,44] enter:block-quote-prefix[45,47] exit:block-quote-prefix[45,47] enter:chunk-text[47,50] enter:data[47,50] exit:data[47,50] exit:chunk-text[47,50] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:block-quote-prefix[52,54] exit:block-quote-prefix[52,54] enter:chunk-text[54,61] enter:data[54,61] exit:data[54,61] exit:chunk-text[54,61] enter:block-quote-prefix[62,64] exit:block-quote-prefix[62,64] enter:chunk-text[64,70] enter:data[64,70] exit:data[64,70] exit:chunk-text[64,70] enter:block-quote-prefix[71,73] exit:block-quote-prefix[71,73] enter:chunk-text[73,78] enter:data[73,78] exit:data[73,78] exit:chunk-text[73,78] exit:block-quote[0,79] end=79
```

## parses: tree

```
Root[0,79]
  children[0]: Blockquote[0,21]
    children: Heading[2,21] value=1 setext
      children[0]: Text[2,7] value="Multi"
      children[1]: Text[7,8] value="\n"
      children[2]: Text[10,14] value="Line"
  children[1]: Blockquote[22,51]
    children: Heading[24,51] value=2 setext
      children[0]: Text[24,29] value="Multi"
      children[1]: Text[29,30] value="\n"
      children[2]: Text[32,36] value="Line"
      children[3]: Text[36,37] value="\n"
      children[4]: Text[39,44] value="Three"
  children[2]: Blockquote[52,79]
    children: Blockquote[54,79]
      children: Heading[56,79] value=1 setext
        children[0]: Text[56,61] value="Multi"
        children[1]: Text[61,62] value="\n"
        children[2]: Text[66,70] value="Line"
```

## prints {"mode":"beautify"}: code

```
> Multi
> Line
> ===

> Multi
> Line
> Three
> ---

> > Multi
> > Line
> > ===
```

## prints {"mode":"copy"}: code

```
> Multi
> Line
> ===

> Multi
> Line
> Three
> ---

> > Multi
> > Line
> > ===

```
