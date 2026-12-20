## tokenizes: tokens

```
enter:block-quote[0,206] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,8] enter:data[2,8] exit:data[2,8] exit:chunk-text[2,8] enter:block-quote-prefix[9,11] exit:block-quote-prefix[9,11] enter:chunk-text[11,60] enter:link[11,38] enter:label-link[11,17] enter:label-marker[11,12] exit:label-marker[11,12] enter:label-text[12,16] enter:chunk-text[12,16] enter:data[12,16] exit:data[12,16] exit:chunk-text[12,16] exit:label-text[12,16] enter:label-marker[16,17] exit:label-marker[16,17] exit:label-link[11,17] enter:resource[17,38] enter:resource-destination[18,37] exit:resource-destination[18,37] exit:resource[17,38] exit:link[11,38] enter:data[38,60] exit:data[38,60] exit:chunk-text[11,60] enter:block-quote-prefix[61,62] exit:block-quote-prefix[61,62] enter:block-quote-prefix[63,65] exit:block-quote-prefix[63,65] enter:chunk-text[65,76] enter:data[65,76] exit:data[65,76] exit:chunk-text[65,76] enter:block-quote-prefix[77,79] exit:block-quote-prefix[77,79] enter:chunk-text[79,120] enter:strong[79,98] enter:attention-sequence[79,81] exit:attention-sequence[79,81] enter:chunk-text[81,96] enter:data[81,96] exit:data[81,96] exit:chunk-text[81,96] enter:attention-sequence[96,98] exit:attention-sequence[96,98] exit:strong[79,98] enter:data[98,120] exit:data[98,120] exit:chunk-text[79,120] enter:line-ending-blank[121,122] exit:line-ending-blank[121,122] enter:block-quote-prefix[122,124] exit:block-quote-prefix[122,124] enter:chunk-text[124,134] enter:data[124,134] exit:data[124,134] exit:chunk-text[124,134] enter:block-quote-prefix[135,137] exit:block-quote-prefix[135,137] enter:chunk-text[137,169] enter:emphasis[137,147] enter:attention-sequence[137,138] exit:attention-sequence[137,138] enter:chunk-text[138,146] enter:data[138,146] exit:data[138,146] exit:chunk-text[138,146] enter:attention-sequence[146,147] exit:attention-sequence[146,147] exit:emphasis[137,147] enter:data[147,169] exit:data[147,169] exit:chunk-text[137,169] enter:line-ending-blank[170,171] exit:line-ending-blank[170,171] enter:block-quote-prefix[171,173] exit:block-quote-prefix[171,173] enter:chunk-text[173,192] enter:strong[173,192] enter:attention-sequence[173,175] exit:attention-sequence[173,175] enter:chunk-text[175,190] enter:data[175,190] exit:data[175,190] exit:chunk-text[175,190] enter:attention-sequence[190,192] exit:attention-sequence[190,192] exit:strong[173,192] exit:chunk-text[173,192] enter:block-quote-prefix[193,195] exit:block-quote-prefix[193,195] enter:chunk-text[195,205] enter:emphasis[195,205] enter:attention-sequence[195,196] exit:attention-sequence[195,196] enter:chunk-text[196,204] enter:data[196,204] exit:data[196,204] exit:chunk-text[196,204] enter:attention-sequence[204,205] exit:attention-sequence[204,205] exit:emphasis[195,205] exit:chunk-text[195,205] exit:block-quote[0,206] enter:line-ending-blank[206,207] exit:line-ending-blank[206,207] enter:paragraph[207,267] enter:chunk-text[207,266] enter:data[207,221] exit:data[207,221] enter:data[221,245] exit:data[221,245] enter:data[245,266] exit:data[245,266] exit:chunk-text[207,266] exit:paragraph[207,267] end=267
```

## parses: tree

```
Root[0,267]
  children[0]: Blockquote[0,121]
    children[0]: Paragraph[2,61]
      children[0]: LinkReference[2,8] name="note" value="NOTE"
        children: Text[3,7] value="NOTE"
      children[1]: Text[8,9] value="\n"
      children[2]: Link[11,38] url[18,37]
        children: Text[12,16] value="Link"
      children[3]: Text[38,60] value=" after link reference."
    children[1]: Paragraph[65,121]
      children[0]: LinkReference[65,76] name="important" value="IMPORTANT"
        children: Text[66,75] value="IMPORTANT"
      children[1]: Text[76,77] value="\n"
      children[2]: Strong[79,98]
        children: Text[81,96] value="Strong emphasis"
      children[3]: Text[98,120] value=" after link reference."
  children[1]: Blockquote[122,170]
    children: Paragraph[124,170]
      children[0]: LinkReference[124,134] name="critical" value="CRITICAL"
        children: Text[125,133] value="CRITICAL"
      children[1]: Text[134,135] value="\n"
      children[2]: Emphasis[137,147] underscore
        children: Text[138,146] value="emphasis"
      children[3]: Text[147,169] value=" oafter link reference"
  children[2]: Blockquote[171,206]
    children: Paragraph[173,206]
      children[0]: Strong[173,192]
        children: Text[175,190] value="Strong emphasis"
      children[1]: Text[192,193] value="\n"
      children[2]: Emphasis[195,205] underscore
        children: Text[196,204] value="emphasis"
  children[3]: Definition[207,221] name="note" value="NOTE" url[215,220]
  children[4]: Definition[221,245] name="important" value="IMPORTANT" url[234,244]
  children[5]: Definition[245,267] name="critical" value="CRITICAL" url[257,266]
```

## prints {"mode":"beautify"}: code

```
> [NOTE]
> [Link](https://example.com) after link reference.
>
> [IMPORTANT]
> **Strong emphasis** after link reference.

> [CRITICAL]
> _emphasis_ oafter link reference

> **Strong emphasis**
> _emphasis_

[NOTE]: /note

[IMPORTANT]: /important

[CRITICAL]: /critical
```

## prints {"mode":"copy"}: code

```
> [NOTE]
> [Link](https://example.com) after link reference.
>
> [IMPORTANT]
> **Strong emphasis** after link reference.

> [CRITICAL]
> _emphasis_ oafter link reference

> **Strong emphasis**
> _emphasis_

[NOTE]: /note
[IMPORTANT]: /important
[CRITICAL]: /critical

```
