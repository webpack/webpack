## tokenizes: tokens

```
length 1402331, sha256 d3efb7fb0db78bc7
ident[0,1] whitespace[1,2] comment[2,6|4,4|2,4]/* whitespace[6,7] comment[7,11|9,9|7,9]/* whitespace[11,12] comment[12,16|14,14|12,14]/* whitespace[16,17] comment[17,21|19,19|17,19]/* whitespace[21,22
…
992,99996|99994,99994|99992,99994]/* whitespace[99996,99997] left-curly-bracket[99997,99998] ident[99998,100003] colon[100003,100004] ident[100004,100007] right-curly-bracket[100007,100008] end=100008
```

## parses: tree

```
length 1064703, sha256 a02ba1164d1f7cb3
Stylesheet[0,100008]
  rules: QualifiedRule[0,100008] block[99997,100008]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Whitespace[6,7] value=" "
    p
…
" "
    prelude[20000]: Whitespace[99996,99997] value=" "
    declarations: Declaration[99998,100007] name="color" name[99998,100003] value[100004,100007]
      value: Ident[100004,100007] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
length 100008, sha256 bfaaae4f7512a0ce
a /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**
…
**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ /**/ {color:red}
```
