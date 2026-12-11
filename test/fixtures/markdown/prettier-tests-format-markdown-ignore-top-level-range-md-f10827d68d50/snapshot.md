## tokenizes: tokens

```
enter:html-flow[0,81] exit:html-flow[0,81] enter:line-ending-blank[81,82] exit:line-ending-blank[81,82] enter:paragraph[82,129] enter:chunk-text[82,128] enter:data[82,128] exit:data[82,128] exit:chunk-text[82,128] exit:paragraph[82,129] enter:line-ending-blank[129,130] exit:line-ending-blank[129,130] enter:html-flow[130,182] exit:html-flow[130,182] enter:line-ending-blank[182,183] exit:line-ending-blank[182,183] enter:block-quote[183,386] enter:block-quote-prefix[183,185] exit:block-quote-prefix[183,185] enter:chunk-text[185,215] enter:data[185,215] exit:data[185,215] exit:chunk-text[185,215] enter:block-quote-prefix[216,218] exit:block-quote-prefix[216,218] enter:chunk-text[218,270] enter:data[218,270] exit:data[218,270] exit:chunk-text[218,270] enter:block-quote-prefix[271,272] exit:block-quote-prefix[271,272] enter:block-quote-prefix[273,275] exit:block-quote-prefix[273,275] enter:chunk-text[275,291] enter:data[275,291] exit:data[275,291] exit:chunk-text[275,291] enter:block-quote-prefix[292,294] exit:block-quote-prefix[292,294] enter:chunk-text[294,303] enter:data[294,303] exit:data[294,303] exit:chunk-text[294,303] enter:block-quote-prefix[304,306] exit:block-quote-prefix[304,306] enter:chunk-text[306,315] enter:data[306,315] exit:data[306,315] exit:chunk-text[306,315] enter:block-quote-prefix[316,318] exit:block-quote-prefix[316,318] enter:chunk-text[318,327] enter:data[318,327] exit:data[318,327] exit:chunk-text[318,327] enter:block-quote-prefix[328,329] exit:block-quote-prefix[328,329] enter:block-quote-prefix[330,332] exit:block-quote-prefix[330,332] enter:chunk-text[332,354] enter:data[332,354] exit:data[332,354] exit:chunk-text[332,354] enter:block-quote-prefix[355,357] exit:block-quote-prefix[355,357] enter:chunk-text[357,385] enter:data[357,385] exit:data[357,385] exit:chunk-text[357,385] exit:block-quote[183,386] end=386
```

## parses: tree

```
Root[0,386]
  children[0]: Html[0,81] value="<!-- prettier-ignore-start -->\n<!-- some tool start (this should be ignored) -->\n"
  children[1]: Paragraph[82,129]
    children: Text[82,128] value="| some | table |\n| - | - |\n| 1 | a |\n| 2 | b |"
  children[2]: Html[130,182] value="<!-- some tool end -->\n<!-- prettier-ignore-end -->\n"
  children[3]: Blockquote[183,386]
    children[0]: Html[185,271] value="<!-- prettier-ignore-start -->\n> <!-- some tool start (this shouldn't be ignored) -->\n"
    children[1]: Paragraph[275,328]
      children: Text[275,327] value="| some | table |\n| - | - |\n| 1 | a |\n| 2 | b |"
    children[2]: Html[332,386] value="<!-- some tool end -->\n> <!-- prettier-ignore-end -->\n"
```

## prints {"mode":"beautify"}: code

```
<!-- prettier-ignore-start -->
<!-- some tool start (this should be ignored) -->

| some | table |
| - | - |
| 1 | a |
| 2 | b |

<!-- some tool end -->
<!-- prettier-ignore-end -->

> <!-- prettier-ignore-start -->
> > <!-- some tool start (this shouldn't be ignored) -->
>
> \| some \| table \|
> \| \- \| \- \|
> \| 1 \| a \|
> \| 2 \| b \|
>
> <!-- some tool end -->
> > <!-- prettier-ignore-end -->
```

## prints {"mode":"beautify","dialect":"gfm","frontmatter":true}: code

```
<!-- prettier-ignore-start -->
<!-- some tool start (this should be ignored) -->

| some | table |
| --- | --- |
| 1 | a |
| 2 | b |

<!-- some tool end -->
<!-- prettier-ignore-end -->

> <!-- prettier-ignore-start -->
> > <!-- some tool start (this shouldn't be ignored) -->
>
> | some | table |
> | --- | --- |
> | 1 | a |
> | 2 | b |
>
> <!-- some tool end -->
> > <!-- prettier-ignore-end -->
```

## prints {"mode":"minify","dialect":"gfm","frontmatter":true}: code

```
<!-- prettier-ignore-start -->
<!-- some tool start (this should be ignored) -->

| some | table |
| --- | --- |
| 1 | a |
| 2 | b |

<!-- some tool end -->
<!-- prettier-ignore-end -->

> <!-- prettier-ignore-start -->
> > <!-- some tool start (this shouldn't be ignored) -->
>
> | some | table |
> | --- | --- |
> | 1 | a |
> | 2 | b |
>
> <!-- some tool end -->
> > <!-- prettier-ignore-end -->
```
