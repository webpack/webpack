## tokenizes: tokens

```
enter:paragraph[0,45] enter:chunk-text[0,44] enter:html-text[0,34] exit:html-text[0,34] enter:html-text[34,44] exit:html-text[34,44] exit:chunk-text[0,44] exit:paragraph[0,45] enter:line-ending-blank[45,46] exit:line-ending-blank[45,46] enter:html-flow[46,83] exit:html-flow[46,83] enter:line-ending-blank[83,84] exit:line-ending-blank[83,84] enter:list-unordered[84,215] enter:list-item[84,215] enter:list-item-prefix[84,85] enter:list-item-marker[84,85] exit:list-item-marker[84,85] exit:list-item-prefix[84,85] enter:chunk-text[86,93] enter:data[86,93] exit:data[86,93] exit:chunk-text[86,93] enter:line-ending-blank[94,95] exit:line-ending-blank[94,95] enter:list-unordered[97,215] enter:list-item[97,215] enter:list-item-prefix[97,98] enter:list-item-marker[97,98] exit:list-item-marker[97,98] exit:list-item-prefix[97,98] enter:chunk-text[99,106] enter:data[99,106] exit:data[99,106] exit:chunk-text[99,106] enter:line-ending-blank[107,108] exit:line-ending-blank[107,108] enter:chunk-text[112,134] enter:data[112,134] exit:data[112,134] exit:chunk-text[112,134] enter:chunk-text[139,147] enter:data[139,147] exit:data[139,147] exit:chunk-text[139,147] enter:chunk-text[152,164] enter:data[152,154] exit:data[152,154] enter:html-text[154,164] exit:html-text[154,164] exit:chunk-text[152,164] enter:line-ending-blank[165,166] exit:line-ending-blank[165,166] enter:chunk-text[170,188] enter:data[170,188] exit:data[170,188] exit:chunk-text[170,188] enter:chunk-text[193,201] enter:data[193,201] exit:data[193,201] exit:chunk-text[193,201] enter:chunk-text[206,214] enter:data[206,214] exit:data[206,214] exit:chunk-text[206,214] exit:list-item[97,215] exit:list-unordered[97,215] exit:list-item[84,215] exit:list-unordered[84,215] enter:line-ending-blank[215,216] exit:line-ending-blank[215,216] enter:block-quote[216,330] enter:block-quote-prefix[216,218] exit:block-quote-prefix[216,218] enter:chunk-text[218,231] enter:data[218,231] exit:data[218,231] exit:chunk-text[218,231] enter:block-quote-prefix[232,233] exit:block-quote-prefix[232,233] enter:block-quote-prefix[234,236] exit:block-quote-prefix[234,236] enter:chunk-text[236,258] enter:data[236,258] exit:data[236,258] exit:chunk-text[236,258] enter:block-quote-prefix[259,261] exit:block-quote-prefix[259,261] enter:chunk-text[261,269] enter:data[261,269] exit:data[261,269] exit:chunk-text[261,269] enter:block-quote-prefix[270,272] exit:block-quote-prefix[270,272] enter:chunk-text[272,284] enter:data[272,274] exit:data[272,274] enter:html-text[274,284] exit:html-text[274,284] exit:chunk-text[272,284] enter:block-quote-prefix[285,286] exit:block-quote-prefix[285,286] enter:block-quote-prefix[287,289] exit:block-quote-prefix[287,289] enter:chunk-text[289,307] enter:data[289,307] exit:data[289,307] exit:chunk-text[289,307] enter:block-quote-prefix[308,310] exit:block-quote-prefix[308,310] enter:chunk-text[310,318] enter:data[310,318] exit:data[310,318] exit:chunk-text[310,318] enter:block-quote-prefix[319,321] exit:block-quote-prefix[319,321] enter:chunk-text[321,329] enter:data[321,329] exit:data[321,329] exit:chunk-text[321,329] exit:block-quote[216,330] enter:line-ending-blank[330,331] exit:line-ending-blank[330,331] enter:paragraph[331,391] enter:chunk-text[331,390] enter:data[331,336] exit:data[331,336] enter:html-text[336,370] exit:html-text[336,370] enter:data[370,375] exit:data[370,375] enter:html-text[375,385] exit:html-text[375,385] enter:data[385,390] exit:data[385,390] exit:chunk-text[331,390] exit:paragraph[331,391] end=391
```

## parses: tree

```
Root[0,391]
  children[0]: Paragraph[0,45]
    children[0]: Html[0,34] value="<unknown title=\"line 1\nline 2\n\">"
    children[1]: Html[34,44] value="</unknown>"
  children[1]: Html[46,83] value="<div title=\"line 1\n  line 2\n\"></div>\n"
  children[2]: List[84,215]
    children: ListItem[84,215] spread
      children[0]: Paragraph[86,94]
        children: Text[86,93] value="In list"
      children[1]: List[97,215]
        children: ListItem[97,215] spread
          children[0]: Paragraph[99,107]
            children: Text[99,106] value="In list"
          children[1]: Paragraph[112,165]
            children[0]: Html[112,154] value="<unknown title=\"line 1\nline 2\n\">"
            children[1]: Html[154,164] value="</unknown>"
          children[2]: Html[170,215] value="<div title=\"line 1\n  line 2\n\"></div>\n"
  children[3]: Blockquote[216,330]
    children[0]: Paragraph[218,232]
      children: Text[218,231] value="in blockquote"
    children[1]: Paragraph[236,285]
      children[0]: Html[236,274] value="<unknown title=\"line 1\nline 2\n\">"
      children[1]: Html[274,284] value="</unknown>"
    children[2]: Html[289,330] value="<div title=\"line 1\n  line 2\n\"></div>\n"
  children[4]: Paragraph[331,391]
    children[0]: Text[331,336] value="text "
    children[1]: Html[336,370] value="<unknown title=\"line 1\nline 2\n\">"
    children[2]: Text[370,375] value="text "
    children[3]: Html[375,385] value="</unknown>"
    children[4]: Text[385,390] value=" text"
```

## prints {"mode":"beautify"}: code

```
<unknown title="line 1
line 2
"></unknown>

<div title="line 1
  line 2
"></div>

- In list
  
  - In list
    
    <unknown title="line 1
    line 2
    "></unknown>
    
    <div title="line 1
      line 2
    "></div>

> in blockquote
>
> <unknown title="line 1
> line 2
> "></unknown>
>
> <div title="line 1
>   line 2
> "></div>

text <unknown title="line 1
line 2
">text </unknown> text

```

## prints {"mode":"copy"}: code

```
<unknown title="line 1
  line 2
"></unknown>

<div title="line 1
  line 2
"></div>

- In list

  - In list

    <unknown title="line 1
      line 2
    "></unknown>

    <div title="line 1
      line 2
    "></div>

> in blockquote
>
> <unknown title="line 1
>   line 2
> "></unknown>
>
> <div title="line 1
>   line 2
> "></div>

text <unknown title="line 1
  line 2
">text </unknown> text

```
