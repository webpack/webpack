## tokenizes: tokens

```
enter:setext-heading[0,17] enter:chunk-text[0,12] enter:data[0,12] exit:data[0,12] exit:chunk-text[0,12] enter:setext-heading-line[13,17] exit:setext-heading-line[13,17] exit:setext-heading[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:block-quote[18,72] enter:block-quote-prefix[18,20] exit:block-quote-prefix[18,20] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] enter:block-quote-prefix[24,26] exit:block-quote-prefix[24,26] enter:chunk-text[26,34] enter:data[26,34] exit:data[26,34] exit:chunk-text[26,34] enter:block-quote-prefix[35,37] exit:block-quote-prefix[35,37] enter:chunk-text[37,40] enter:data[37,40] exit:data[37,40] exit:chunk-text[37,40] enter:block-quote-prefix[41,42] exit:block-quote-prefix[41,42] enter:block-quote-prefix[43,45] exit:block-quote-prefix[43,45] enter:chunk-text[45,50] enter:data[45,50] exit:data[45,50] exit:chunk-text[45,50] enter:block-quote-prefix[51,53] exit:block-quote-prefix[51,53] enter:chunk-text[53,63] enter:data[53,63] exit:data[53,63] exit:chunk-text[53,63] enter:block-quote-prefix[64,66] exit:block-quote-prefix[64,66] enter:chunk-text[66,71] enter:data[66,71] exit:data[66,71] exit:chunk-text[66,71] exit:block-quote[18,72] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:list-unordered[73,102] enter:list-item[73,102] enter:list-item-prefix[73,74] enter:list-item-marker[73,74] exit:list-item-marker[73,74] exit:list-item-prefix[73,74] enter:chunk-text[75,80] enter:data[75,80] exit:data[75,80] exit:chunk-text[75,80] enter:chunk-text[83,93] enter:data[83,93] exit:data[83,93] exit:chunk-text[83,93] enter:chunk-text[96,101] enter:data[96,101] exit:data[96,101] exit:chunk-text[96,101] exit:list-item[73,102] exit:list-unordered[73,102] enter:line-ending-blank[102,103] exit:line-ending-blank[102,103] enter:block-quote[103,126] enter:block-quote-prefix[103,105] exit:block-quote-prefix[103,105] enter:chunk-text[105,108] enter:data[105,108] exit:data[105,108] exit:chunk-text[105,108] enter:block-quote-prefix[109,111] exit:block-quote-prefix[109,111] enter:chunk-text[111,119] enter:data[111,119] exit:data[111,119] exit:chunk-text[111,119] enter:block-quote-prefix[120,122] exit:block-quote-prefix[120,122] enter:chunk-text[122,125] enter:data[122,125] exit:data[122,125] exit:chunk-text[122,125] exit:block-quote[103,126] end=126
```

## parses: tree

```
Root[0,126]
  children[0]: Heading[0,17] value=1 setext
    children[0]: Text[0,3] value="foo"
    children[1]: Text[3,4] value="\n"
    children[2]: Text[4,12] value="{.class}"
  children[1]: Blockquote[18,72]
    children[0]: Heading[20,41] value=1 setext
      children[0]: Text[20,23] value="foo"
      children[1]: Text[23,24] value="\n"
      children[2]: Text[26,34] value="{.class}"
    children[1]: Blockquote[45,72]
      children: Heading[47,72] value=1 setext
        children[0]: Text[47,50] value="foo"
        children[1]: Text[50,51] value="\n"
        children[2]: Text[55,63] value="{.class}"
  children[2]: List[73,102]
    children: ListItem[73,102]
      children: Blockquote[75,102]
        children: Heading[77,102] value=1 setext
          children[0]: Text[77,80] value="foo"
          children[1]: Text[80,81] value="\n"
          children[2]: Text[85,93] value="{.class}"
  children[3]: Blockquote[103,126]
    children: Heading[105,126] value=1 setext
      children[0]: Text[105,108] value="foo"
      children[1]: Text[108,109] value="\n"
      children[2]: Text[111,119] value="{.class}"
```

## prints {"mode":"beautify"}: code

```
foo
{.class}
===

> foo
> {.class}
> ===
>
> > foo
> > {.class}
> > ===

* > foo
  > {.class}
  > ===

> foo
> {.class}
> ===
```

## prints {"mode":"copy"}: code

```
foo
{.class}
===

> foo
> {.class}
> ===
>
> > foo
> > {.class}
> > ===

* > foo
  > {.class}
  > ===

> foo
>	{.class}
>	===

```
