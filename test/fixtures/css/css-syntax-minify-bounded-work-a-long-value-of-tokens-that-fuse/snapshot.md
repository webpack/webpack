## tokenizes: tokens

```
length 2789036, sha256 d7bb11e9f3760695
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] number[4,5]integer number[5,7]integer number[7,9]integer number[9,11]integer number[11,13]integer number[13,15]integer number[15,17]integer num
…
5]integer number[199995,199997]integer number[199997,199999]integer number[199999,200001]integer number[200001,200003]integer number[200003,200005]integer right-curly-bracket[200005,200006] end=200006
```

## parses: tree

```
length 7766958, sha256 b1f4ff425f7816ba
Stylesheet[0,200006]
  rules: QualifiedRule[0,200006] block[1,200006]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,200005] name="x" name[2,3] value[4,200005]
      value[0]: Numbe
…
] value=-1 integer value[199999,200001]
      value[99999]: Number[200001,200003] value=-1 integer value[200001,200003]
      value[100000]: Number[200003,200005] value=-1 integer value[200003,200005]
```

## prints {"mode":"beautify"}: code

```
length 250013, sha256 d5b6576ad896f4b5
a {
  x: 1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1
…
-1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1;
}
```

## prints {"mode":"minify"}: code

```
length 250006, sha256 54d20cc1c1040098
a{x:1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1
…
1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1-1 -1}
```
