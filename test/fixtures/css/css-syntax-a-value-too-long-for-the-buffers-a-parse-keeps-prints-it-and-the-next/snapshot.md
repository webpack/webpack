## tokenizes: tokens

```
length 1697891, sha256 af91cd08f900604f
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] ident[6,7] whitespace[7,8] ident[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] ident[12,13] whitespace[13,14]
…
95,79996] ident[79996,79997] whitespace[79997,79998] ident[79998,79999] whitespace[79999,80000] ident[80000,80001] whitespace[80001,80002] ident[80002,80003] right-curly-bracket[80003,80004] end=80004
```

## parses: tree

```
length 4086825, sha256 2066d513c7a4eb2e
Stylesheet[0,80004]
  rules: QualifiedRule[0,80004] block[1,80004]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,80003] name="b" name[2,3] value[4,80003]
      value[0]: Ident[4,5]
…
 value[79995]: Whitespace[79999,80000] value=" "
      value[79996]: Ident[80000,80001] value="x"
      value[79997]: Whitespace[80001,80002] value=" "
      value[79998]: Ident[80002,80003] value="x"
```

## prints {"mode":"beautify"}: code

```
length 80011, sha256 35aa6e03130996a2
a {
  b: x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x
…
x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x;
}
```

## prints {"mode":"minify"}: code

```
length 80004, sha256 4bf17b839a93a7c8
a{b:x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x 
…
x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x}
```

## prints {"mode":"copy"}: code

```
length 80004, sha256 4bf17b839a93a7c8
a{b:x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x 
…
x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x x}
```
