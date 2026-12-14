## tokenizes: tokens

```
enter:paragraph[0,123] enter:chunk-text[0,122] enter:data[0,25] exit:data[0,25] enter:data[25,50] exit:data[25,50] enter:code-text[50,62] enter:code-text-sequence[50,52] exit:code-text-sequence[50,52] enter:code-text-data[52,60] exit:code-text-data[52,60] enter:code-text-sequence[60,62] exit:code-text-sequence[60,62] exit:code-text[50,62] enter:data[62,74] exit:data[62,74] enter:data[74,99] exit:data[74,99] enter:data[99,101] exit:data[99,101] enter:data[101,110] exit:data[101,110] enter:data[110,111] exit:data[110,111] enter:data[111,122] exit:data[111,122] exit:chunk-text[0,122] exit:paragraph[0,123] enter:line-ending-blank[123,124] exit:line-ending-blank[123,124] enter:html-flow[124,460] exit:html-flow[124,460] enter:line-ending-blank[460,461] exit:line-ending-blank[460,461] enter:html-flow[461,718] exit:html-flow[461,718] end=718
```

## parses: tree

```
Root[0,718]
  children[0]: Definition[0,25] name="image-reference" value="Image-reference" url[19,24]
  children[1]: Definition[25,74] name="image reference with ``backtick``" value="   Image reference with ``backtick``   " url[68,73]
  children[2]: Definition[74,123] name="image reference with ``backtick `" value="   Image reference with ``backtick `   " url[117,122]
  children[3]: Html[124,142] value="<!-- backtick -->\n"
  children[4]: List[142,460]
    children[0]: ListItem[142,188]
      children: Paragraph[144,188]
        children: Image[144,187] url[181,186]
          children[0]: Text[146,164] value="   Image alt with "
          children[1]: InlineCode[164,176] value="backtick"
          children[2]: Text[176,179] value="   "
    children[1]: ListItem[188,234]
      children: Paragraph[190,234]
        children: Image[190,233] url[227,232]
          children[0]: Text[192,210] value="   Image alt with "
          children[1]: Text[210,212] value="``"
          children[2]: Text[212,221] value="backtick "
          children[3]: Text[221,222] value="`"
          children[4]: Text[222,225] value="   "
    children[2]: ListItem[234,300]
      children: Paragraph[236,300]
        children: ImageReference[236,299] name="image-reference" value="Image-reference"
          children[0]: Text[238,266] value="   Image reference alt with "
          children[1]: InlineCode[266,278] value="backtick"
          children[2]: Text[278,281] value="   "
    children[3]: ListItem[300,366]
      children: Paragraph[302,366]
        children: ImageReference[302,365] name="image-reference" value="Image-reference"
          children[0]: Text[304,332] value="   Image reference alt with "
          children[1]: Text[332,334] value="``"
          children[2]: Text[334,343] value="backtick "
          children[3]: Text[343,344] value="`"
          children[4]: Text[344,347] value="   "
    children[4]: ListItem[366,413]
      children: Paragraph[368,413]
        children: ImageReference[368,412] name="image reference with ``backtick``" value="   Image reference with ``backtick``   "
          children[0]: Text[370,394] value="   Image reference with "
          children[1]: InlineCode[394,406] value="backtick"
          children[2]: Text[406,409] value="   "
    children[5]: ListItem[413,460]
      children: Paragraph[415,460]
        children: ImageReference[415,459] name="image reference with ``backtick `" value="   Image reference with ``backtick `   "
          children[0]: Text[417,441] value="   Image reference with "
          children[1]: Text[441,443] value="``"
          children[2]: Text[443,452] value="backtick "
          children[3]: Text[452,453] value="`"
          children[4]: Text[453,456] value="   "
  children[5]: Html[461,486] value="<!-- square brackets -->\n"
  children[6]: List[486,718]
    children[0]: ListItem[486,539]
      children: Paragraph[488,539]
        children: Image[488,538] url[532,537]
          children: Text[490,530] value="   Image alt with [ square brackets ]   "
    children[1]: ListItem[539,592]
      children: Paragraph[541,592]
        children: Image[541,591] url[585,590]
          children: Text[543,583] value="   Image alt with [[square brackets]]   "
    children[2]: ListItem[592,655]
      children: Paragraph[594,655]
        children: ImageReference[594,654] name="image-reference" value="Image-reference"
          children: Text[596,636] value="   Image alt with [ square brackets ]   "
    children[3]: ListItem[655,718]
      children: Paragraph[657,718]
        children: ImageReference[657,717] name="image-reference" value="Image-reference"
          children: Text[659,699] value="   Image alt with [[square brackets]]   "
```

## prints {"mode":"beautify"}: code

```
[Image-reference]: a.png

[   Image reference with ``backtick``   ]: a.png

[   Image reference with ``backtick `   ]: a.png

<!-- backtick -->

- ![   Image alt with `backtick`   ](a.png)
- ![   Image alt with ``backtick `   ](a.png)
- ![   Image reference alt with `backtick`   ][Image-reference]
- ![   Image reference alt with ``backtick `   ][Image-reference]
- ![   Image reference with `backtick`   ][   Image reference with ``backtick``   ]
- ![   Image reference with ``backtick `   ][]

<!-- square brackets -->

- ![   Image alt with [ square brackets ]   ](a.png)
- ![   Image alt with [[square brackets]]   ](a.png)
- ![   Image alt with [ square brackets ]   ][Image-reference]
- ![   Image alt with [[square brackets]]   ][Image-reference]

```

## prints {"mode":"copy"}: code

```
[Image-reference]: a.png
[   Image reference with ``backtick``   ]: a.png
[   Image reference with ``backtick `   ]: a.png

<!-- backtick -->
- ![   Image alt with ``backtick``   ](a.png)
- ![   Image alt with ``backtick `   ](a.png)
- ![   Image reference alt with ``backtick``   ][Image-reference]
- ![   Image reference alt with ``backtick `   ][Image-reference]
- ![   Image reference with ``backtick``   ][]
- ![   Image reference with ``backtick `   ][]

<!-- square brackets -->
- ![   Image alt with [ square brackets ]   ](a.png)
- ![   Image alt with [[square brackets]]   ](a.png)
- ![   Image alt with [ square brackets ]   ][Image-reference]
- ![   Image alt with [[square brackets]]   ][Image-reference]

```
