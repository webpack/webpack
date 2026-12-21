## tokenizes: tokens

```
length 3067927, sha256 c554b370c1cdb7e3
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] ident[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] ident[12,13] whitespace[13,14]
…
39997,139998] ident[139998,139999] whitespace[139999,140000] ident[140000,140001] whitespace[140001,140002] ident[140002,140003] whitespace[140003,140004] right-curly-bracket[140004,140005] end=140005
```

## parses: tree

```
length 7296836, sha256 6778e84332182765
Stylesheet[0,140005]
  rules: QualifiedRule[0,140005] block[1,140005]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,140004] name="b" name[2,3] value[4,140003]
      value[0]: Ident
…
5]: Whitespace[139999,140000] value=" "
      value[139996]: Ident[140000,140001] value="x"
      value[139997]: Whitespace[140001,140002] value=" "
      value[139998]: Ident[140002,140003] value="x"
```

## prints {"mode":"beautify"}: code

```
length 147380, sha256 1c4f32e1070fcaa0
a {
  b: x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x
    x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x
    x x x x x x x x x x x x x x x x
…
 x x x x x x x x x x x x
    x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x
    x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x
    x x x x;
}

```

## prints {"mode":"minify"}: code

```
length 140004, sha256 6226dc615d469ab0
a{b:x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x 
…
x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x}
```

## prints {"mode":"copy"}: code

```
length 140005, sha256 d7e588e58401e550
a{b:x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x 
…
 x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x }
```

## prints {"visit":{"types":["Ident"]}}: visits

```
length 1848927, sha256 1f92dcb0b31a8511
Ident[0,1]
/Ident
Ident[4,5]
/Ident
Ident[6,7]
/Ident
Ident[8,9]
/Ident
Ident[10,11]
/Ident
Ident[12,13]
/Ident
Ident[14,15]
/Ident
Ident[16,17]
/Ident
Ident[18,19]
/Ident
Ident[20,21]
/Ident
Ident[22
…
dent
Ident[139990,139991]
/Ident
Ident[139992,139993]
/Ident
Ident[139994,139995]
/Ident
Ident[139996,139997]
/Ident
Ident[139998,139999]
/Ident
Ident[140000,140001]
/Ident
Ident[140002,140003]
/Ident
```
