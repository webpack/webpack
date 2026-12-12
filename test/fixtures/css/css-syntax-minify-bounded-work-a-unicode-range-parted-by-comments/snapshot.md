## tokenizes: tokens

```
length 12233675, sha256 a90edd3a3391311f
at-keyword[0,10|1,10] left-curly-bracket[10,11] ident[11,24] colon[24,25] ident[25,26] number[26,28]integer comment[28,32|30,30|28,30]/* comma[32,33] ident[33,34] number[34,36]integer comment[36,40|38
…
] number[800018,800020]integer comment[800020,800024|800022,800022|800020,800022]/* comma[800024,800025] ident[800025,800026] number[800026,800028]integer right-curly-bracket[800028,800029] end=800029
```

## parses: tree

```
length 18178206, sha256 2108ca12295efdc9
Stylesheet[0,800029]
  rules: AtRule[0,800029] name="font-face" name[1,10] block[10,800029]
    declarations: Declaration[11,800028] name="unicode-range" name[11,24] value[25,800028]
      value[0]: I
…
e[800018,800020]
      value[299999]: Comma[800024,800025] value=","
      value[300000]: Ident[800025,800026] value="U"
      value[300001]: Number[800026,800028] value=1 integer value[800026,800028]
```

## prints {"mode":"beautify"}: code

```
length 400036, sha256 12fd82c9d5b23b4b
@font-face {
  unicode-range: U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+
…
0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+1;
}
```

## prints {"mode":"minify"}: code

```
length 400029, sha256 ce051bb5df69de02
@font-face{unicode-range:U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0
…
U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+0,U+1}
```

## prints {"mode":"copy"}: code

```
length 800029, sha256 eb1061d422792008
@font-face{unicode-range:U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/
…
**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+0/**/,U+1}
```
