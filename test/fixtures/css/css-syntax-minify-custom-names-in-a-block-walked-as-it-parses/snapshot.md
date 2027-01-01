## tokenizes: tokens

```
length 920395, sha256 fa7ef472157b412e
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] delim[24,25] delim[25,26] dimension[26,31|26,29|29,31]integer right-parenthesis[31,32] comma
…
 left-curly-bracket[85860,85861] ident[85861,85864] colon[85864,85865] dimension[85865,85871|85865,85869|85869,85871]integer right-curly-bracket[85871,85872] right-curly-bracket[85872,85873] end=85873
```

## parses: tree

```
length 1800607, sha256 b2bb8db55ab8fdb9
Stylesheet[0,85873]
  rules[0]: AtRule[0,38] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--n"
    prelude[2]: Whitespace[17,18] value
…
-h"
      declarations: Declaration[85861,85871] name="top" name[85861,85864] value[85865,85871]
        value: Dimension[85865,85871] name="px" value=3999 integer name[85869,85871] value[85865,85869]
```

## prints {"mode":"beautify"}: code

```
length 141880, sha256 1476f73d3a1679a1
@custom-media --n (width>=100px), print;
@custom-selector :--h h1, .x;
@media (--n) and (hover) {
  .a0:--h {
    top: 0px;
  }
  .a1:--h {
    top: 1px;
  }
  .a2:--h {
    top: 2px;
  }
  .a3:--h {

…
 top: 3994px;
  }
  .a3995:--h {
    top: 3995px;
  }
  .a3996:--h {
    top: 3996px;
  }
  .a3997:--h {
    top: 3997px;
  }
  .a3998:--h {
    top: 3998px;
  }
  .a3999:--h {
    top: 3999px;
  }
}

```

## prints {"mode":"minify"}: code

```
length 85871, sha256 2c265f9095477ac9
@custom-media --n (width>=100px),print;@custom-selector :--h h1,.x;@media (--n) and (hover){.a0:--h{top:0}.a1:--h{top:1px}.a2:--h{top:2px}.a3:--h{top:3px}.a4:--h{top:4px}.a5:--h{top:5px}.a6:--h{top:6p
…
}.a3991:--h{top:3991px}.a3992:--h{top:3992px}.a3993:--h{top:3993px}.a3994:--h{top:3994px}.a3995:--h{top:3995px}.a3996:--h{top:3996px}.a3997:--h{top:3997px}.a3998:--h{top:3998px}.a3999:--h{top:3999px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
length 109831, sha256 d43c7573155955ae
@media (width>=100px) and (hover),print and (hover){.a0:is(h1,.x){top:0}.a1:is(h1,.x){top:1px}.a2:is(h1,.x){top:2px}.a3:is(h1,.x){top:3px}.a4:is(h1,.x){top:4px}.a5:is(h1,.x){top:5px}.a6:is(h1,.x){top:
…
px}.a3993:is(h1,.x){top:3993px}.a3994:is(h1,.x){top:3994px}.a3995:is(h1,.x){top:3995px}.a3996:is(h1,.x){top:3996px}.a3997:is(h1,.x){top:3997px}.a3998:is(h1,.x){top:3998px}.a3999:is(h1,.x){top:3999px}}
```

## prints {"mode":"copy"}: code

```
length 85873, sha256 3264e0d010630ec6
@custom-media --n (width>=100px),print;@custom-selector :--h h1,.x;@media (--n) and (hover){.a0:--h{top:0px}.a1:--h{top:1px}.a2:--h{top:2px}.a3:--h{top:3px}.a4:--h{top:4px}.a5:--h{top:5px}.a6:--h{top:
…
}.a3991:--h{top:3991px}.a3992:--h{top:3992px}.a3993:--h{top:3993px}.a3994:--h{top:3994px}.a3995:--h{top:3995px}.a3996:--h{top:3996px}.a3997:--h{top:3997px}.a3998:--h{top:3998px}.a3999:--h{top:3999px}}
```
