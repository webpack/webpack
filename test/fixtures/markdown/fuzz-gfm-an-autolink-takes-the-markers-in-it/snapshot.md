## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:data[0,11] exit:data[0,11] enter:code-text[11,19] enter:code-text-sequence[11,14] exit:code-text-sequence[11,14] enter:code-text-data[14,16] exit:code-text-data[14,16] enter:code-text-sequence[16,19] exit:code-text-sequence[16,19] exit:code-text[11,19] enter:data[19,20] exit:data[19,20] enter:data[20,23] exit:data[20,23] exit:chunk-text[0,23] exit:paragraph[0,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:paragraph[25,46] enter:chunk-text[25,45] enter:strong[25,41] enter:attention-sequence[25,27] exit:attention-sequence[25,27] enter:chunk-text[27,39] enter:data[27,35] exit:data[27,35] enter:code-text[35,38] enter:code-text-sequence[35,36] exit:code-text-sequence[35,36] enter:code-text-data[36,37] exit:code-text-data[36,37] enter:code-text-sequence[37,38] exit:code-text-sequence[37,38] exit:code-text[35,38] enter:data[38,39] exit:data[38,39] exit:chunk-text[27,39] enter:attention-sequence[39,41] exit:attention-sequence[39,41] exit:strong[25,41] enter:data[41,42] exit:data[41,42] enter:code-text[42,45] enter:code-text-sequence[42,43] exit:code-text-sequence[42,43] enter:code-text-data[43,44] exit:code-text-data[43,44] enter:code-text-sequence[44,45] exit:code-text-sequence[44,45] exit:code-text[42,45] exit:chunk-text[25,45] exit:paragraph[25,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,66] enter:chunk-text[47,65] enter:emphasis[47,61] enter:attention-sequence[47,48] exit:attention-sequence[47,48] enter:chunk-text[48,60] enter:data[48,60] exit:data[48,60] exit:chunk-text[48,60] enter:attention-sequence[60,61] exit:attention-sequence[60,61] exit:emphasis[47,61] enter:data[61,65] exit:data[61,65] exit:chunk-text[47,65] exit:paragraph[47,66] enter:line-ending-blank[66,67] exit:line-ending-blank[66,67] enter:paragraph[67,89] enter:chunk-text[67,88] enter:data[67,80] exit:data[67,80] enter:code-text[80,86] enter:code-text-sequence[80,81] exit:code-text-sequence[80,81] enter:code-text-data[81,85] exit:code-text-data[81,85] enter:code-text-sequence[85,86] exit:code-text-sequence[85,86] exit:code-text[80,86] enter:data[86,87] exit:data[86,87] enter:data[87,88] exit:data[87,88] exit:chunk-text[67,88] exit:paragraph[67,89] enter:line-ending-blank[89,90] exit:line-ending-blank[89,90] enter:paragraph[90,114] enter:chunk-text[90,113] enter:data[90,106] exit:data[90,106] enter:code-text[106,111] enter:code-text-sequence[106,107] exit:code-text-sequence[106,107] enter:code-text-data[107,110] exit:code-text-data[107,110] enter:code-text-sequence[110,111] exit:code-text-sequence[110,111] exit:code-text[106,111] enter:data[111,112] exit:data[111,112] enter:data[112,113] exit:data[112,113] exit:chunk-text[90,113] exit:paragraph[90,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:paragraph[115,125] enter:chunk-text[115,124] enter:emphasis[115,124] enter:attention-sequence[115,116] exit:attention-sequence[115,116] enter:chunk-text[116,123] enter:data[116,123] exit:data[116,123] exit:chunk-text[116,123] enter:attention-sequence[123,124] exit:attention-sequence[123,124] exit:emphasis[115,124] exit:chunk-text[115,124] exit:paragraph[115,125] end=125
```

## parses: tree

````
Root[0,125]
  children[0]: Paragraph[0,24]
    children[0]: Text[0,11] value="*http://a.b"
    children[1]: InlineCode[11,19] value="* "
    children[2]: Text[19,20] value="a"
    children[3]: Text[20,23] value="```"
  children[1]: Paragraph[25,46]
    children[0]: Strong[25,41]
      children[0]: Text[27,35] value="www.a.b/"
      children[1]: InlineCode[35,38] value="c"
      children[2]: Text[38,39] value="d"
    children[1]: Text[41,42] value=" "
    children[2]: InlineCode[42,45] value="a"
  children[2]: Paragraph[47,66]
    children[0]: Emphasis[47,61]
      children: Text[48,60] value="http://a.b/c"
    children[1]: Text[61,65] value="y* z"
  children[3]: Paragraph[67,89]
    children[0]: Text[67,80] value="~~http://a.b/"
    children[1]: InlineCode[80,86] value="c~~ "
    children[2]: Text[86,87] value="a"
    children[3]: Text[87,88] value="`"
  children[4]: Paragraph[90,114]
    children[0]: Text[90,106] value="[x] _http://a.b/"
    children[1]: InlineCode[106,111] value="c_ "
    children[2]: Text[111,112] value="a"
    children[3]: Text[112,113] value="`"
  children[5]: Paragraph[115,125]
    children: Emphasis[115,124]
      children: Text[116,123] value="a_b@c.d"
````

## prints {"mode":"beautify"}: code

````
*http://a.b` *  `a```

**www.a.b/`c`d** `a`

*http://a.b/c*y* z

~~http://a.b/` c~~  `a`

[x] _http://a.b/` c_  `a`

*a_b@c.d*
````

## prints {"mode":"beautify","dialect":"gfm"}: code

````
*http://a.b```* `a`

**www.a.b/`c`d** ``a``

*http://a.b/c*y* z

~~http://a.b/`c~~ ``a``

[x] _http://a.b/`c_ ``a``

*a_b@c.d*
````

## prints {"mode":"minify","dialect":"gfm"}: code

````
*http://a.b```* `a`

**www.a.b/`c`d** ``a``

*http://a.b/c*y* z

~~http://a.b/`c~~ ``a``

[x] _http://a.b/`c_ ``a``

*a_b@c.d*
````

## prints {"mode":"copy"}: code

````
*http://a.b```* ```a```

**www.a.b/`c`d** `a`

*http://a.b/c*y* z

~~http://a.b/`c~~ `a`

[x] _http://a.b/`c_ `a`

*a_b@c.d*

````
