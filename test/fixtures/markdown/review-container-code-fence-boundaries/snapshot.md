## tokenizes: tokens

```
enter:block-quote[0,193] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,40] enter:data[12,40] exit:data[12,40] exit:chunk-text[12,40] enter:block-quote-prefix[41,43] exit:block-quote-prefix[41,43] enter:chunk-text[43,76] enter:emphasis[43,50] enter:attention-sequence[43,44] exit:attention-sequence[43,44] enter:chunk-text[44,49] enter:data[44,49] exit:data[44,49] exit:chunk-text[44,49] enter:attention-sequence[49,50] exit:attention-sequence[49,50] exit:emphasis[43,50] enter:data[50,51] exit:data[50,51] enter:link[51,63] enter:label-link[51,57] enter:label-marker[51,52] exit:label-marker[51,52] enter:label-text[52,56] enter:chunk-text[52,56] enter:data[52,56] exit:data[52,56] exit:chunk-text[52,56] exit:label-text[52,56] enter:label-marker[56,57] exit:label-marker[56,57] exit:label-link[51,57] enter:resource[57,63] enter:resource-destination[58,62] exit:resource-destination[58,62] exit:resource[57,63] exit:link[51,63] enter:data[63,64] exit:data[63,64] enter:html-text[64,67] exit:html-text[64,67] enter:data[67,72] exit:data[67,72] enter:html-text[72,76] exit:html-text[72,76] exit:chunk-text[43,76] enter:line-ending-blank[77,78] exit:line-ending-blank[77,78] enter:block-quote-prefix[78,80] exit:block-quote-prefix[78,80] enter:chunk-text[80,87] enter:data[80,87] exit:data[80,87] exit:chunk-text[80,87] enter:block-quote-prefix[88,90] exit:block-quote-prefix[88,90] enter:chunk-text[90,118] enter:data[90,118] exit:data[90,118] exit:chunk-text[90,118] enter:block-quote-prefix[119,121] exit:block-quote-prefix[119,121] enter:chunk-text[121,154] enter:emphasis[121,128] enter:attention-sequence[121,122] exit:attention-sequence[121,122] enter:chunk-text[122,127] enter:data[122,127] exit:data[122,127] exit:chunk-text[122,127] enter:attention-sequence[127,128] exit:attention-sequence[127,128] exit:emphasis[121,128] enter:data[128,129] exit:data[128,129] enter:link[129,141] enter:label-link[129,135] enter:label-marker[129,130] exit:label-marker[129,130] enter:label-text[130,134] enter:chunk-text[130,134] enter:data[130,134] exit:data[130,134] exit:chunk-text[130,134] exit:label-text[130,134] enter:label-marker[134,135] exit:label-marker[134,135] exit:label-link[129,135] enter:resource[135,141] enter:resource-destination[136,140] exit:resource-destination[136,140] exit:resource[135,141] exit:link[129,141] enter:data[141,142] exit:data[141,142] enter:html-text[142,145] exit:html-text[142,145] enter:data[145,150] exit:data[145,150] enter:html-text[150,154] exit:html-text[150,154] exit:chunk-text[121,154] enter:line-ending-blank[155,156] exit:line-ending-blank[155,156] enter:block-quote-prefix[156,158] exit:block-quote-prefix[156,158] enter:chunk-text[158,163] enter:data[158,163] exit:data[158,163] exit:chunk-text[158,163] enter:block-quote-prefix[164,166] exit:block-quote-prefix[164,166] enter:chunk-text[166,192] enter:data[166,192] exit:data[166,192] exit:chunk-text[166,192] exit:block-quote[0,193] enter:line-ending-blank[193,194] exit:line-ending-blank[193,194] enter:paragraph[194,228] enter:chunk-text[194,227] enter:emphasis[194,201] enter:attention-sequence[194,195] exit:attention-sequence[194,195] enter:chunk-text[195,200] enter:data[195,200] exit:data[195,200] exit:chunk-text[195,200] enter:attention-sequence[200,201] exit:attention-sequence[200,201] exit:emphasis[194,201] enter:data[201,202] exit:data[201,202] enter:link[202,214] enter:label-link[202,208] enter:label-marker[202,203] exit:label-marker[202,203] enter:label-text[203,207] enter:chunk-text[203,207] enter:data[203,207] exit:data[203,207] exit:chunk-text[203,207] exit:label-text[203,207] enter:label-marker[207,208] exit:label-marker[207,208] exit:label-link[202,208] enter:resource[208,214] enter:resource-destination[209,213] exit:resource-destination[209,213] exit:resource[208,214] exit:link[202,214] enter:data[214,215] exit:data[214,215] enter:html-text[215,218] exit:html-text[215,218] enter:data[218,223] exit:data[218,223] enter:html-text[223,227] exit:html-text[223,227] exit:chunk-text[194,227] exit:paragraph[194,228] end=228
```

## parses: tree

```
Root[0,228]
  children[0]: Blockquote[0,77]
    children[0]: Blockquote[2,41]
      children: Code[4,41] name="md" value="<b>*code* [link](/url)</b>\n" lang[7,9]
    children[1]: Paragraph[43,77]
      children[0]: Emphasis[43,50]
        children: Text[44,49] value="after"
      children[1]: Text[50,51] value=" "
      children[2]: Link[51,63] url[58,62]
        children: Text[52,56] value="link"
      children[3]: Text[63,64] value=" "
      children[4]: Html[64,67] value="<b>"
      children[5]: Text[67,72] value="after"
      children[6]: Html[72,76] value="</b>"
  children[1]: Blockquote[78,155]
    children[0]: List[80,119]
      children: ListItem[80,119]
        children: Code[82,119] name="md" value="<b>*code* [link](/url)</b>\n" lang[85,87]
    children[1]: Paragraph[121,155]
      children[0]: Emphasis[121,128]
        children: Text[122,127] value="after"
      children[1]: Text[128,129] value=" "
      children[2]: Link[129,141] url[136,140]
        children: Text[130,134] value="link"
      children[3]: Text[141,142] value=" "
      children[4]: Html[142,145] value="<b>"
      children[5]: Text[145,150] value="after"
      children[6]: Html[150,154] value="</b>"
  children[2]: Blockquote[156,193]
    children: Code[158,193] name="md" value="<b>*code* [link](/url)</b>\n" lang[161,163]
  children[3]: Paragraph[194,228]
    children[0]: Emphasis[194,201]
      children: Text[195,200] value="after"
    children[1]: Text[201,202] value=" "
    children[2]: Link[202,214] url[209,213]
      children: Text[203,207] value="link"
    children[3]: Text[214,215] value=" "
    children[4]: Html[215,218] value="<b>"
    children[5]: Text[218,223] value="after"
    children[6]: Html[223,227] value="</b>"
```

## prints {"mode":"beautify"}: code

````
> > ```md
> > <b>*code* [link](/url)</b>
> > ```
>
> *after* [link](/url) <b>after</b>

> - ```md
>   <b>*code* [link](/url)</b>
>   ```
>
> *after* [link](/url) <b>after</b>

> ```md
> <b>*code* [link](/url)</b>
> ```

*after* [link](/url) <b>after</b>

````

## prints {"mode":"copy"}: code

````
> > ```md
> > <b>*code* [link](/url)</b>
> *after* [link](/url) <b>after</b>

> - ```md
>   <b>*code* [link](/url)</b>
> *after* [link](/url) <b>after</b>

> ```md
> <b>*code* [link](/url)</b>

*after* [link](/url) <b>after</b>

````
