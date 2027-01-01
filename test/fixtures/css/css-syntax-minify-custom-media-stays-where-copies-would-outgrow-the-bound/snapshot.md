## tokenizes: tokens

```
length 1713, sha256 7743539116961fb3
at-keyword[0,13|1,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] right-parenthesis[24,25] comma[25,26] left-parenthesis[26,27] ident[27,32] right-parenthesis
…
6] ident[2400126,2400129] colon[2400129,2400130] dimension[2400130,2400133|2400130,2400131|2400131,2400133]integer right-curly-bracket[2400133,2400134] right-curly-bracket[2400134,2400135] end=2400135
```

## parses: tree

```
length 2402676, sha256 48e14497235b7d03
Stylesheet[0,2400135]
  rules[0]: AtRule[0,33] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,17] value="--n"
    prelude[2]: Whitespace[17,18] val
…
s: Declaration[2400126,2400133] name="top" name[2400126,2400129] value[2400130,2400133]
        value: Dimension[2400130,2400133] name="px" value=1 integer name[2400131,2400133] value[2400130,2400131]
```

## prints {"mode":"beautify"}: code

```
length 2400172, sha256 45321a790f661dc6
@custom-media --n (color), (hover);
@custom-media --s (width>=1px);
@media (--n) and (aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa) {
  a {
    top: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
length 2400135, sha256 1218d9ae97ec70e6
@custom-media --n (color),(hover);@custom-media --s (width>=1px);@media (--n) and (aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa){a{top:1px}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]},"transforms":{"customMedia":true,"customSelectors":true}}: code

```
length 2400077, sha256 b7d9517d38533e8a
@media (--n) and (aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa){a{top:1px}}
```

## prints {"mode":"copy"}: code

```
length 2400135, sha256 1218d9ae97ec70e6
@custom-media --n (color),(hover);@custom-media --s (width>=1px);@media (--n) and (aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
…
aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa){a{top:1px}}
```
