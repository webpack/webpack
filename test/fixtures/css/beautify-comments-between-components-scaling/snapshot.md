## tokenizes: tokens

```
length 538, sha256 7758f9957df2ef25
ident[0,1] whitespace[1,2] comment[2,7|4,5|2,4]/* whitespace[7,9] comment[9,14|11,12|9,11]/* whitespace[14,16] comment[16,21|18,19|16,18]/* whitespace[21,23] left-curly-bracket[23,24] ident[24,29] col
…
[44,49|46,47|44,46]/* whitespace[49,51] comment[51,56|53,54|51,53]/* whitespace[56,57] number[57,58]integer comma[58,59] number[59,60]integer right-parenthesis[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
length 854, sha256 4fc6bdf08011755b
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[23,62]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Whitespace[7,9] value="\n "
    prelude[3]: Wh
…
alue[5]: Whitespace[56,57] value="\n"
        value[6]: Number[57,58] value=2 integer value[57,58]
        value[7]: Comma[58,59] value=","
        value[8]: Number[59,60] value=3 integer value[59,60]
```

## prints {"mode":"beautify"}: code

```
a /*c*/
/*c*/
/*c*/ {
  color: rgb(1, /*c*/ /*c*/ /*c*/ 2, 3);
}

```

## prints {"mode":"minify"}: code

```
a{color:#010203}
```

## prints {"mode":"copy"}: code

```
a /*c*/
 /*c*/
 /*c*/
 {color:rgb(1, /*c*/
 /*c*/
 /*c*/
2,3)}
```
