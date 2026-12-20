## tokenizes: tokens

```
enter:paragraph[0,37] enter:chunk-text[0,36] enter:data[0,36] exit:data[0,36] exit:chunk-text[0,36] exit:paragraph[0,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:paragraph[38,145] enter:chunk-text[38,144] enter:data[38,144] exit:data[38,144] exit:chunk-text[38,144] exit:paragraph[38,145] enter:line-ending-blank[145,146] exit:line-ending-blank[145,146] enter:paragraph[146,168] enter:chunk-text[146,167] enter:data[146,167] exit:data[146,167] exit:chunk-text[146,167] exit:paragraph[146,168] enter:line-ending-blank[168,169] exit:line-ending-blank[168,169] enter:thematic-break[169,173] exit:thematic-break[169,173] enter:line-ending-blank[173,174] exit:line-ending-blank[173,174] enter:paragraph[174,195] enter:chunk-text[174,194] enter:data[174,194] exit:data[174,194] exit:chunk-text[174,194] exit:paragraph[174,195] enter:line-ending-blank[195,196] exit:line-ending-blank[195,196] enter:paragraph[196,218] enter:chunk-text[196,217] enter:data[196,217] exit:data[196,217] exit:chunk-text[196,217] exit:paragraph[196,218] enter:line-ending-blank[218,219] exit:line-ending-blank[218,219] enter:paragraph[219,240] enter:chunk-text[219,239] enter:data[219,239] exit:data[219,239] exit:chunk-text[219,239] exit:paragraph[219,240] enter:line-ending-blank[240,241] exit:line-ending-blank[240,241] enter:paragraph[241,263] enter:chunk-text[241,262] enter:data[241,262] exit:data[241,262] exit:chunk-text[241,262] exit:paragraph[241,263] enter:line-ending-blank[263,264] exit:line-ending-blank[263,264] enter:paragraph[264,284] enter:chunk-text[264,283] enter:data[264,283] exit:data[264,283] exit:chunk-text[264,283] exit:paragraph[264,284] enter:line-ending-blank[284,285] exit:line-ending-blank[284,285] enter:paragraph[285,305] enter:chunk-text[285,304] enter:data[285,304] exit:data[285,304] exit:chunk-text[285,304] exit:paragraph[285,305] end=305
```

## parses: tree

```
Root[0,305]
  children[0]: Paragraph[0,37]
    children[0]: Text[0,16] value="{{% blocks/cover"
    children[1]: Text[16,17] value="\n"
    children[2]: Text[17,32] value="title=\"Welcome\""
    children[3]: Text[32,33] value="\n"
    children[4]: Text[33,36] value="%}}"
  children[1]: Paragraph[38,145]
    children: Text[38,144] value="This input uses Hugo shortcode. Prettier doesn't support this explicitly but it shouldn't break it either."
  children[2]: Paragraph[146,168]
    children: Text[146,167] value="{{% /blocks/cover %}}"
  children[3]: ThematicBreak[169,173]
  children[4]: Paragraph[174,195]
    children[0]: Text[174,190] value="{{% blocks/cover"
    children[1]: Text[190,191] value="\n"
    children[2]: Text[191,194] value="%}}"
  children[5]: Paragraph[196,218]
    children[0]: Text[196,212] value="{{% blocks/cover"
    children[1]: Text[212,213] value="\n"
    children[2]: Text[213,217] value="%%}}"
  children[6]: Paragraph[219,240]
    children[0]: Text[219,235] value="{{% blocks/cover"
    children[1]: Text[235,236] value="\n"
    children[2]: Text[236,239] value="}}}"
  children[7]: Paragraph[241,263]
    children[0]: Text[241,258] value="{{{% blocks/cover"
    children[1]: Text[258,259] value="\n"
    children[2]: Text[259,262] value="%}}"
  children[8]: Paragraph[264,284]
    children[0]: Text[264,279] value="{% blocks/cover"
    children[1]: Text[279,280] value="\n"
    children[2]: Text[280,283] value="%}}"
  children[9]: Paragraph[285,305]
    children[0]: Text[285,300] value="{{ blocks/cover"
    children[1]: Text[300,301] value="\n"
    children[2]: Text[301,304] value="%}}"
```

## prints {"mode":"beautify"}: code

```
{{% blocks/cover
title="Welcome"
%}}

This input uses Hugo shortcode. Prettier doesn't support this explicitly but it shouldn't break it either.

{{% /blocks/cover %}}

***

{{% blocks/cover
%}}

{{% blocks/cover
%%}}

{{% blocks/cover
}}}

{{{% blocks/cover
%}}

{% blocks/cover
%}}

{{ blocks/cover
%}}
```

## prints {"mode":"copy"}: code

```
{{% blocks/cover
title="Welcome"
%}}

This input uses Hugo shortcode. Prettier doesn't support this explicitly but it shouldn't break it either.

{{% /blocks/cover %}}

---

{{% blocks/cover
%}}

{{% blocks/cover
%%}}

{{% blocks/cover
}}}

{{{% blocks/cover
%}}

{% blocks/cover
%}}

{{ blocks/cover
%}}

```
