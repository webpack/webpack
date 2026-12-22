## tokenizes: tokens

```
enter:paragraph[0,79] enter:chunk-text[0,78] enter:data[0,44] exit:data[0,44] enter:data[44,49] exit:data[44,49] enter:data[49,57] exit:data[49,57] enter:data[57,68] exit:data[57,68] enter:data[68,78] exit:data[68,78] exit:chunk-text[0,78] exit:paragraph[0,79] enter:line-ending-blank[79,80] exit:line-ending-blank[79,80] enter:paragraph[80,154] enter:chunk-text[80,153] enter:data[80,149] exit:data[80,149] enter:data[149,153] exit:data[149,153] exit:chunk-text[80,153] exit:paragraph[80,154] enter:line-ending-blank[154,155] exit:line-ending-blank[154,155] enter:paragraph[155,254] enter:chunk-text[155,253] enter:data[155,253] exit:data[155,253] exit:chunk-text[155,253] exit:paragraph[155,254] enter:block-quote[254,393] enter:block-quote-prefix[254,256] exit:block-quote-prefix[254,256] enter:chunk-text[256,338] enter:data[256,334] exit:data[256,334] enter:data[334,338] exit:data[334,338] exit:chunk-text[256,338] enter:block-quote-prefix[339,340] exit:block-quote-prefix[339,340] enter:block-quote-prefix[341,343] exit:block-quote-prefix[341,343] enter:chunk-text[343,392] enter:data[343,392] exit:data[343,392] exit:chunk-text[343,392] exit:block-quote[254,393] enter:line-ending-blank[393,394] exit:line-ending-blank[393,394] enter:paragraph[394,499] enter:chunk-text[394,498] enter:data[394,403] exit:data[394,403] enter:link[403,498] enter:label-link[403,474] enter:label-marker[403,404] exit:label-marker[403,404] enter:label-text[404,473] enter:chunk-text[404,473] enter:data[404,473] exit:data[404,473] exit:chunk-text[404,473] exit:label-text[404,473] enter:label-marker[473,474] exit:label-marker[473,474] exit:label-link[403,474] enter:resource[474,498] enter:resource-destination[475,497] exit:resource-destination[475,497] exit:resource[474,498] exit:link[403,498] exit:chunk-text[394,498] exit:paragraph[394,499] enter:line-ending-blank[499,500] exit:line-ending-blank[499,500] enter:paragraph[500,520] enter:chunk-text[500,519] enter:data[500,519] exit:data[500,519] exit:chunk-text[500,519] exit:paragraph[500,520] enter:line-ending-blank[520,521] exit:line-ending-blank[520,521] enter:code-indented[521,545] exit:code-indented[521,545] end=545
```

## parses: tree

```
Root[0,545]
  children[0]: Paragraph[0,79]
    children[0]: Text[0,57] value="Nested footnotes are considered poor style. [^a] [^xkcd] "
    children[1]: LinkReference[57,67] name="^indent1" value="^indent1"
      children: Text[58,66] value="^indent1"
    children[2]: Text[67,78] value=" [^indent2]"
  children[1]: Paragraph[80,154]
    children: Text[80,153] value="[^a]: This does not mean that footnotes cannot reference each other. [^b]"
  children[2]: Paragraph[155,254]
    children: Text[155,253] value="[^b]: This means that a footnote definition cannot be directly inside another footnote definition."
  children[3]: Blockquote[254,393]
    children[0]: Paragraph[256,339]
      children: Text[256,338] value="This means that a footnote cannot be directly inside another footnote's body. [^e]"
    children[1]: Paragraph[343,393]
      children: Text[343,392] value="[^e]: They can, however, be inside anything else."
  children[4]: Paragraph[394,499]
    children[0]: Text[394,403] value="[^xkcd]: "
    children[1]: Link[403,498] url[475,497]
      children: Text[404,473] value="The other kind of nested footnote is, however, considered poor style."
  children[5]: Definition[500,520] name="^indent1" value="^indent1" url[512,519]
  children[6]: Code[521,545] value="[^indent2]: indent2\n" indented
```

## prints {"mode":"beautify"}: code

```
Nested footnotes are considered poor style. [^a] [^xkcd] [^indent1] [^indent2]

[^a]: This does not mean that footnotes cannot reference each other. [^b]

[^b]: This means that a footnote definition cannot be directly inside another footnote definition.

> This means that a footnote cannot be directly inside another footnote's body. [^e]
>
> [^e]: They can, however, be inside anything else.

[^xkcd]: [The other kind of nested footnote is, however, considered poor style.](https://xkcd.com/1208/)

[^indent1]: indent1

    [^indent2]: indent2
```

## prints {"mode":"copy"}: code

```
Nested footnotes are considered poor style. [^a] [^xkcd] [^indent1] [^indent2]

[^a]: This does not mean that footnotes cannot reference each other. [^b]

[^b]: This means that a footnote definition cannot be directly inside another footnote definition.
> This means that a footnote cannot be directly inside another footnote's body. [^e]
>
> [^e]: They can, however, be inside anything else.

[^xkcd]: [The other kind of nested footnote is, however, considered poor style.](https://xkcd.com/1208/)

[^indent1]: indent1

    [^indent2]: indent2

```
