## tokenizes: tokens

```
enter:html-flow[0,19] exit:html-flow[0,19] enter:paragraph[19,25] enter:chunk-text[19,24] enter:emphasis[19,24] enter:attention-sequence[19,20] exit:attention-sequence[19,20] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[19,24] exit:chunk-text[19,24] exit:paragraph[19,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:html-flow[26,58] exit:html-flow[26,58] enter:paragraph[58,64] enter:chunk-text[58,63] enter:emphasis[58,63] enter:attention-sequence[58,59] exit:attention-sequence[58,59] enter:chunk-text[59,62] enter:data[59,62] exit:data[59,62] exit:chunk-text[59,62] enter:attention-sequence[62,63] exit:attention-sequence[62,63] exit:emphasis[58,63] exit:chunk-text[58,63] exit:paragraph[58,64] enter:line-ending-blank[64,65] exit:line-ending-blank[64,65] enter:html-flow[65,89] exit:html-flow[65,89] enter:paragraph[89,95] enter:chunk-text[89,94] enter:emphasis[89,94] enter:attention-sequence[89,90] exit:attention-sequence[89,90] enter:chunk-text[90,93] enter:data[90,93] exit:data[90,93] exit:chunk-text[90,93] enter:attention-sequence[93,94] exit:attention-sequence[93,94] exit:emphasis[89,94] exit:chunk-text[89,94] exit:paragraph[89,95] enter:line-ending-blank[95,96] exit:line-ending-blank[95,96] enter:paragraph[96,106] enter:chunk-text[96,105] enter:data[96,105] exit:data[96,105] exit:chunk-text[96,105] exit:paragraph[96,106] enter:html-flow[106,129] exit:html-flow[106,129] enter:paragraph[129,135] enter:chunk-text[129,134] enter:emphasis[129,134] enter:attention-sequence[129,130] exit:attention-sequence[129,130] enter:chunk-text[130,133] enter:data[130,133] exit:data[130,133] exit:chunk-text[130,133] enter:attention-sequence[133,134] exit:attention-sequence[133,134] exit:emphasis[129,134] exit:chunk-text[129,134] exit:paragraph[129,135] enter:line-ending-blank[135,136] exit:line-ending-blank[135,136] enter:block-quote[136,172] enter:block-quote-prefix[136,138] exit:block-quote-prefix[136,138] enter:chunk-text[138,146] enter:data[138,146] exit:data[138,146] exit:chunk-text[138,146] enter:block-quote-prefix[147,149] exit:block-quote-prefix[147,149] enter:chunk-text[149,163] enter:data[149,163] exit:data[149,163] exit:chunk-text[149,163] enter:block-quote-prefix[164,166] exit:block-quote-prefix[164,166] enter:chunk-text[166,171] enter:emphasis[166,171] enter:attention-sequence[166,167] exit:attention-sequence[166,167] enter:chunk-text[167,170] enter:data[167,170] exit:data[167,170] exit:chunk-text[167,170] enter:attention-sequence[170,171] exit:attention-sequence[170,171] exit:emphasis[166,171] exit:chunk-text[166,171] exit:block-quote[136,172] enter:line-ending-blank[172,173] exit:line-ending-blank[172,173] enter:list-unordered[173,205] enter:list-item[173,205] enter:list-item-prefix[173,174] enter:list-item-marker[173,174] exit:list-item-marker[173,174] exit:list-item-prefix[173,174] enter:chunk-text[175,180] enter:data[175,180] exit:data[175,180] exit:chunk-text[175,180] enter:chunk-text[183,195] enter:data[183,195] exit:data[183,195] exit:chunk-text[183,195] enter:line-ending-blank[196,197] exit:line-ending-blank[196,197] enter:chunk-text[199,204] enter:emphasis[199,204] enter:attention-sequence[199,200] exit:attention-sequence[199,200] enter:chunk-text[200,203] enter:data[200,203] exit:data[200,203] exit:chunk-text[200,203] enter:attention-sequence[203,204] exit:attention-sequence[203,204] exit:emphasis[199,204] exit:chunk-text[199,204] exit:list-item[173,205] exit:list-unordered[173,205] enter:line-ending-blank[205,206] exit:line-ending-blank[205,206] enter:html-flow[206,226] exit:html-flow[206,226] enter:paragraph[226,232] enter:chunk-text[226,231] enter:emphasis[226,231] enter:attention-sequence[226,227] exit:attention-sequence[226,227] enter:chunk-text[227,230] enter:data[227,230] exit:data[227,230] exit:chunk-text[227,230] enter:attention-sequence[230,231] exit:attention-sequence[230,231] exit:emphasis[226,231] exit:chunk-text[226,231] exit:paragraph[226,232] enter:line-ending-blank[232,233] exit:line-ending-blank[232,233] enter:html-flow[233,291] exit:html-flow[233,291] enter:paragraph[291,297] enter:chunk-text[291,296] enter:emphasis[291,296] enter:attention-sequence[291,292] exit:attention-sequence[291,292] enter:chunk-text[292,295] enter:data[292,295] exit:data[292,295] exit:chunk-text[292,295] enter:attention-sequence[295,296] exit:attention-sequence[295,296] exit:emphasis[291,296] exit:chunk-text[291,296] exit:paragraph[291,297] end=297
```

## parses: tree

```
Root[0,297]
  children[0]: Html[0,19] value="<script>\nfoo</pre>\n"
  children[1]: Paragraph[19,25]
    children: Emphasis[19,24]
      children: Text[20,23] value="bar"
  children[2]: Html[26,58] value="<style>p{color:red;}</textarea>\n"
  children[3]: Paragraph[58,64]
    children: Emphasis[58,63]
      children: Text[59,62] value="bar"
  children[4]: Html[65,89] value="<PRE>\nfoo</Script> tail\n"
  children[5]: Paragraph[89,95]
    children: Emphasis[89,94]
      children: Text[90,93] value="bar"
  children[6]: Paragraph[96,106]
    children: Text[96,105] value="paragraph"
  children[7]: Html[106,129] value="<textarea>\nfoo</style>\n"
  children[8]: Paragraph[129,135]
    children: Emphasis[129,134]
      children: Text[130,133] value="bar"
  children[9]: Blockquote[136,172]
    children[0]: Html[138,164] value="<script>\nfoo</textarea>\n"
    children[1]: Paragraph[166,172]
      children: Emphasis[166,171]
        children: Text[167,170] value="bar"
  children[10]: List[173,205]
    children: ListItem[173,205] spread
      children[0]: Html[175,196] value="<pre>\nfoo</script>\n"
      children[1]: Paragraph[199,205]
        children: Emphasis[199,204]
          children: Text[200,203] value="bar"
  children[11]: Html[206,226] value="<style>\nfoo</style>\n"
  children[12]: Paragraph[226,232]
    children: Emphasis[226,231]
      children: Text[227,230] value="bar"
  children[13]: Html[233,291] value="<script>\n<pre>\nfoo</prefix></ pre></pre >\n*raw*\n</script>\n"
  children[14]: Paragraph[291,297]
    children: Emphasis[291,296]
      children: Text[292,295] value="bar"
```

## prints {"mode":"beautify"}: code

```
<script>
foo</pre>

*bar*

<style>p{color:red;}</textarea>

*bar*

<PRE>
foo</Script> tail

*bar*

paragraph

<textarea>
foo</style>

*bar*

> <script>
> foo</textarea>
>
> *bar*

- <pre>
  foo</script>
  
  *bar*

<style>
foo</style>

*bar*

<script>
<pre>
foo</prefix></ pre></pre >
*raw*
</script>

*bar*

```

## prints {"mode":"copy"}: code

```
<script>
foo</pre>
*bar*

<style>p{color:red;}</textarea>
*bar*

<PRE>
foo</Script> tail
*bar*

paragraph
<textarea>
foo</style>
*bar*

> <script>
> foo</textarea>
> *bar*

- <pre>
  foo</script>

  *bar*

<style>
foo</style>
*bar*

<script>
<pre>
foo</prefix></ pre></pre >
*raw*
</script>
*bar*

```
