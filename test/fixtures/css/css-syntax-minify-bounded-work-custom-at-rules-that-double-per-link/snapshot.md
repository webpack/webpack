## tokenizes: tokens

```
length 16512, sha256 bc7c5ff08cb7fbcd
at-keyword[0,16|1,16] whitespace[16,17] colon[17,18] ident[18,22] whitespace[22,23] delim[23,24] ident[24,25] semicolon[25,26] at-keyword[26,42|27,42] whitespace[42,43] colon[43,44] ident[44,48] white
…
urly-bracket[2370,2371] ident[2371,2372] left-curly-bracket[2372,2373] ident[2373,2376] colon[2376,2377] number[2377,2378]integer right-curly-bracket[2378,2379] right-curly-bracket[2379,2380] end=2380
```

## parses: tree

```
length 31475, sha256 dbc7f4ed4efdaa84
Stylesheet[0,2380]
  rules[0]: AtRule[0,25] name="custom-selector" name[1,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Colon[17,18] value=":"
    prelude[2]: Ident[18,22] value="--s
…
2379]
      prelude: Ident[2371,2372] value="a"
      declarations: Declaration[2373,2378] name="top" name[2373,2376] value[2377,2378]
        value: Number[2377,2378] value=0 integer value[2377,2378]
```

## prints {"mode":"beautify"}: code

```
length 2468, sha256 f84571e4f4363ea1
@custom-selector :--s0 .a;
@custom-selector :--s1 :--s0 :--s0;
@custom-selector :--s2 :--s1 :--s1;
@custom-selector :--s3 :--s2 :--s2;
@custom-selector :--s4 :--s3 :--s3;
@custom-selector :--s5 :--s4 
…
) and (--m26);
@custom-media --m28 (--m27) and (--m27);
@custom-media --m29 (--m28) and (--m28);
@custom-media --m30 (--m29) and (--m29);
:--s30 {
  top: 0;
}
@media (--m30) {
  a {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
length 2377, sha256 3880f1d0abf9d74f
@custom-selector :--s0 .a;@custom-selector :--s1 :--s0 :--s0;@custom-selector :--s2 :--s1 :--s1;@custom-selector :--s3 :--s2 :--s2;@custom-selector :--s4 :--s3 :--s3;@custom-selector :--s5 :--s4 :--s4
…
5);@custom-media --m27 (--m26) and (--m26);@custom-media --m28 (--m27) and (--m27);@custom-media --m29 (--m28) and (--m28);@custom-media --m30 (--m29) and (--m29);:--s30{top:0}@media (--m30){a{top:0}}
```

## prints {"mode":"copy"}: code

```
length 2380, sha256 0cadb9abeb42e89a
@custom-selector :--s0 .a;@custom-selector :--s1 :--s0 :--s0;@custom-selector :--s2 :--s1 :--s1;@custom-selector :--s3 :--s2 :--s2;@custom-selector :--s4 :--s3 :--s3;@custom-selector :--s5 :--s4 :--s4
…
5);@custom-media --m27 (--m26) and (--m26);@custom-media --m28 (--m27) and (--m27);@custom-media --m29 (--m28) and (--m28);@custom-media --m30 (--m29) and (--m29);:--s30{top:0}@media (--m30){a{top:0}}
```

## prints {"print":"cssMinify","customMedia":true,"customSelectors":true}: code

```
length 4549, sha256 3ce89e8d047e99c8
@custom-media --m0 (width>=1px);@custom-media --m1 (width>=1px) and (width>=1px);@custom-media --m2 (width>=1px) and (width>=1px) and (width>=1px) and (width>=1px);@custom-media --m3 (width>=1px) and 
…
AAwC,wCAAwC,wCAAwC,wCAAwC,aAAa,eAAe"}
── warnings
CSS minification: writing every @custom-media and @custom-selector name out would grow the stylesheet past its size bound, so some are left as written
```
