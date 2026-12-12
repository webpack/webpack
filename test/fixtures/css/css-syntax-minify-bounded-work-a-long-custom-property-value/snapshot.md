## tokenizes: tokens

```
length 9177947, sha256 42f6673a7abca826
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] ident[14,15] whitespace[15
…
99999,400000] ident[400000,400001] whitespace[400001,400002] ident[400002,400003] whitespace[400003,400004] ident[400004,400005] whitespace[400005,400006] right-curly-bracket[400006,400007] end=400007
```

## parses: tree

```
length 21466858, sha256 8e1a7ccef940d84f
Stylesheet[0,400007]
  rules: QualifiedRule[0,400007] block[1,400007]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,400006] name="--x" name[2,5] value[6,400005]
      value[0]: Ide
…
5]: Whitespace[400001,400002] value=" "
      value[399996]: Ident[400002,400003] value="a"
      value[399997]: Whitespace[400003,400004] value=" "
      value[399998]: Ident[400004,400005] value="a"
```

## prints {"mode":"beautify"}: code

```
length 400013, sha256 bdbb7811885b79ca
a {
  --x: a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a
…
a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a;
}
```

## prints {"mode":"minify"}: code

```
length 400006, sha256 640c27d77084cd6c
a{--x:a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a 
…
a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a}
```

## prints {"mode":"copy"}: code

```
length 400007, sha256 891c2c8dc51339da
a{--x:a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a 
…
 a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a a }
```
