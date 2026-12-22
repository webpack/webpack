## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:block-quote[6,8] enter:block-quote-prefix[6,7] exit:block-quote-prefix[6,7] exit:block-quote[6,8] enter:paragraph[8,12] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] exit:paragraph[8,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,21] enter:chunk-text[13,20] enter:data[13,20] exit:data[13,20] exit:chunk-text[13,20] exit:paragraph[13,21] enter:block-quote[21,23] enter:block-quote-prefix[21,22] exit:block-quote-prefix[21,22] exit:block-quote[21,23] enter:paragraph[23,27] enter:chunk-text[23,26] enter:data[23,26] exit:data[23,26] exit:chunk-text[23,26] exit:paragraph[23,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:html-flow[28,40] exit:html-flow[28,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:html-flow[41,53] exit:html-flow[41,53] end=53
```

## parses: tree

```
Root[0,53]
  children[0]: Paragraph[0,6]
    children: Text[0,5] value="</foo"
  children[1]: Blockquote[6,8]
  children[2]: Paragraph[8,12]
    children: Text[8,11] value="bar"
  children[3]: Paragraph[13,21]
    children: Text[13,18] value="</foo"
  children[4]: Blockquote[21,23]
  children[5]: Paragraph[23,27]
    children: Text[23,26] value="bar"
  children[6]: Html[28,40] value="</foo >\nbar\n"
  children[7]: Html[41,53] value="</foo\t>\nbar\n"
```

## prints {"mode":"beautify"}: code

```
</foo

>

bar

</foo

>

bar

</foo >
bar

</foo	>
bar

```

## prints {"mode":"copy"}: code

```
</foo
>
bar

</foo  
>
bar

</foo >
bar

</foo	>
bar

```
