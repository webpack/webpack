## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,19] exit:data[0,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,42] enter:chunk-text[21,41] enter:data[21,41] exit:data[21,41] exit:chunk-text[21,41] exit:paragraph[21,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:paragraph[43,62] enter:chunk-text[43,61] enter:data[43,61] exit:data[43,61] exit:chunk-text[43,61] exit:paragraph[43,62] enter:line-ending-blank[62,63] exit:line-ending-blank[62,63] enter:paragraph[63,86] enter:chunk-text[63,85] enter:data[63,85] exit:data[63,85] exit:chunk-text[63,85] exit:paragraph[63,86] enter:line-ending-blank[86,87] exit:line-ending-blank[86,87] enter:paragraph[87,111] enter:chunk-text[87,110] enter:data[87,110] exit:data[87,110] exit:chunk-text[87,110] exit:paragraph[87,111] enter:line-ending-blank[111,112] exit:line-ending-blank[111,112] enter:paragraph[112,131] enter:chunk-text[112,130] enter:data[112,130] exit:data[112,130] exit:chunk-text[112,130] exit:paragraph[112,131] enter:line-ending-blank[131,132] exit:line-ending-blank[131,132] enter:paragraph[132,152] enter:chunk-text[132,151] enter:data[132,151] exit:data[132,151] exit:chunk-text[132,151] exit:paragraph[132,152] enter:line-ending-blank[152,153] exit:line-ending-blank[152,153] enter:paragraph[153,178] enter:chunk-text[153,177] enter:data[153,177] exit:data[153,177] exit:chunk-text[153,177] exit:paragraph[153,178] enter:line-ending-blank[178,179] exit:line-ending-blank[178,179] enter:paragraph[179,201] enter:chunk-text[179,200] enter:data[179,200] exit:data[179,200] exit:chunk-text[179,200] exit:paragraph[179,201] end=201
```

## parses: tree

```
Root[0,201]
  children[0]: Paragraph[0,20]
    children: Text[0,19] value="ahttp://example.com"
  children[1]: Paragraph[21,42]
    children: Text[21,41] value="xhttps://example.com"
  children[2]: Paragraph[43,62]
    children: Text[43,61] value="Xftp://example.com"
  children[3]: Paragraph[63,86]
    children: Text[63,85] value="httphttp://example.com"
  children[4]: Paragraph[87,111]
    children: Text[87,110] value="ahttp://www.example.com"
  children[5]: Paragraph[112,131]
    children: Text[112,130] value="1ftp://example.com"
  children[6]: Paragraph[132,152]
    children: Text[132,151] value="1http://example.com"
  children[7]: Paragraph[153,178]
    children: Text[153,177] value="visit http://example.com"
  children[8]: Paragraph[179,201]
    children: Text[179,200] value="(https://example.com)"
```

## prints {"mode":"beautify"}: code

```
ahttp://example.com

xhttps://example.com

Xftp://example.com

httphttp://example.com

ahttp://www.example.com

1ftp://example.com

1http://example.com

visit http://example.com

(https://example.com)
```

## prints {"mode":"copy"}: code

```
ahttp://example.com

xhttps://example.com

Xftp://example.com

httphttp://example.com

ahttp://www.example.com

1ftp://example.com

1http://example.com

visit http://example.com

(https://example.com)

```
