## tokenizes: tokens

```
enter:paragraph[0,31] enter:chunk-text[0,30] enter:autolink[0,30] enter:autolink-protocol[1,29] exit:autolink-protocol[1,29] exit:autolink[0,30] exit:chunk-text[0,30] exit:paragraph[0,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:paragraph[32,62] enter:chunk-text[32,61] enter:autolink[32,61] enter:autolink-protocol[33,60] exit:autolink-protocol[33,60] exit:autolink[32,61] exit:chunk-text[32,61] exit:paragraph[32,62] enter:line-ending-blank[62,63] exit:line-ending-blank[62,63] enter:paragraph[63,94] enter:chunk-text[63,93] enter:autolink[63,93] enter:autolink-protocol[64,92] exit:autolink-protocol[64,92] exit:autolink[63,93] exit:chunk-text[63,93] exit:paragraph[63,94] enter:line-ending-blank[94,95] exit:line-ending-blank[94,95] enter:paragraph[95,126] enter:chunk-text[95,125] enter:autolink[95,125] enter:autolink-protocol[96,124] exit:autolink-protocol[96,124] exit:autolink[95,125] exit:chunk-text[95,125] exit:paragraph[95,126] enter:line-ending-blank[126,127] exit:line-ending-blank[126,127] enter:paragraph[127,161] enter:chunk-text[127,160] enter:autolink[127,160] enter:autolink-protocol[128,159] exit:autolink-protocol[128,159] exit:autolink[127,160] exit:chunk-text[127,160] exit:paragraph[127,161] enter:line-ending-blank[161,162] exit:line-ending-blank[161,162] enter:paragraph[162,192] enter:chunk-text[162,191] enter:autolink[162,191] enter:autolink-protocol[163,190] exit:autolink-protocol[163,190] exit:autolink[162,191] exit:chunk-text[162,191] exit:paragraph[162,192] enter:line-ending-blank[192,193] exit:line-ending-blank[192,193] enter:paragraph[193,220] enter:chunk-text[193,219] enter:autolink[193,219] enter:autolink-protocol[194,218] exit:autolink-protocol[194,218] exit:autolink[193,219] exit:chunk-text[193,219] exit:paragraph[193,220] end=220
```

## parses: tree

```
Root[0,220]
  children[0]: Paragraph[0,31]
    children: Link[0,30] autolink url[1,29]
      children: Text[1,29] value="https://example.com/a&copy;b"
  children[1]: Paragraph[32,62]
    children: Link[32,61] autolink url[33,60]
      children: Text[33,60] value="https://example.com/a&amp;b"
  children[2]: Paragraph[63,94]
    children: Link[63,93] autolink url[64,92]
      children: Text[64,92] value="https://example.com/a&#169;b"
  children[3]: Paragraph[95,126]
    children: Link[95,125] autolink url[96,124]
      children: Text[96,124] value="https://example.com/a&#xA9;b"
  children[4]: Paragraph[127,161]
    children: Link[127,160] autolink url[128,159]
      children: Text[128,159] value="https://example.com/a&unknown;b"
  children[5]: Paragraph[162,192]
    children: Link[162,191] autolink url[163,190]
      children: Text[163,190] value="mailto:a&copy;b@example.com"
  children[6]: Paragraph[193,220]
    children: Link[193,219] autolink url[194,218]
      children: Text[194,218] value="https://example.com/a\\*b"
```

## prints {"mode":"beautify"}: code

```
<https://example.com/a&copy;b>

<https://example.com/a&amp;b>

<https://example.com/a&#169;b>

<https://example.com/a&#xA9;b>

<https://example.com/a&unknown;b>

<mailto:a&copy;b@example.com>

<https://example.com/a\*b>
```

## prints {"mode":"copy"}: code

```
<https://example.com/a&copy;b>

<https://example.com/a&amp;b>

<https://example.com/a&#169;b>

<https://example.com/a&#xA9;b>

<https://example.com/a&unknown;b>

<mailto:a&copy;b@example.com>

<https://example.com/a\*b>

```
