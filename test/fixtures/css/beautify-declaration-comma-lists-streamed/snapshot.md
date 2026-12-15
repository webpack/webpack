## tokenizes: tokens

```
length 1605149, sha256 619dc6cdf54da7e7
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] delim[23,24] ident[24,26] left
…
[163653,163654] delim[163654,163655] ident[163655,163656] left-curly-bracket[163656,163657] ident[163657,163658] colon[163658,163659] ident[163659,163660] right-curly-bracket[163660,163661] end=163661
```

## parses: tree

```
length 2932627, sha256 519aec61da70cd26
Stylesheet[0,163661]
  rules[0]: AtRule[0,81864] name="media" name[1,6] block[22,81864]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,17
…
655] value="."
    prelude[1]: Ident[163655,163656] value="z"
    declarations: Declaration[163657,163660] name="a" name[163657,163658] value[163659,163660]
      value: Ident[163659,163660] value="b"
```

## prints {"mode":"beautify"}: code

```
length 275695, sha256 18bf349d54c994f0
@media (min-width: 1px) {
  .a0 {
    box-shadow:
      0 1rem 6rem rgba(0, 0, 0, 0.18),
      0 0.3rem 1rem rgba(0, 0, 0, 0.17);
  }
  .a1 {
    margin: 1px;
  }
  .a2 {
    margin: 2px;
  }
  .a3 {

…
px;
  }
  .a3995 {
    margin: 3995px;
  }
  .a3996 {
    margin: 3996px;
  }
  .a3997 {
    margin: 3997px;
  }
  .a3998 {
    margin: 3998px;
  }
  .a3999 {
    margin: 3999px;
  }
}
.z {
  a: b;
}

```

## prints {"mode":"minify"}: code

```
length 163639, sha256 e37844400c0c711e
@media (width>=1px){.a0{box-shadow:0 1rem 6rem#0000002e,0 .3rem 1rem#0000002b}.a1{margin:1px}.a2{margin:2px}.a3{margin:3px}.a4{margin:4px}.a5{margin:5px}.a6{margin:6px}.a7{margin:7px}.a8{margin:8px}.a
…
px}.a3991{margin:3991px}.a3992{margin:3992px}.a3993{margin:3993px}.a3994{margin:3994px}.a3995{margin:3995px}.a3996{margin:3996px}.a3997{margin:3997px}.a3998{margin:3998px}.a3999{margin:3999px}}.z{a:b}
```

## prints {"mode":"beautify","printWidth":120,"tabWidth":4,"source":"input.css"}: code

```
length 339709, sha256 6298999562257c67
@media (min-width: 1px) {
    .a0 {
        box-shadow:
            0 1rem 6rem rgba(0, 0, 0, 0.18),
            0 0.3rem 1rem rgba(0, 0, 0, 0.17);
    }
    .a1 {
        margin: 1px;
    }
    .a2 {
…
x;
    }
    .a3996 {
        margin: 3996px;
    }
    .a3997 {
        margin: 3997px;
    }
    .a3998 {
        margin: 3998px;
    }
    .a3999 {
        margin: 3999px;
    }
}
.z {
    a: b;
}

```

## prints {"mode":"copy"}: code

```
length 163661, sha256 d0b678093fcfd08f
@media (min-width:1px){.a0{box-shadow:0 1rem 6rem rgba(0,0,0,0.18),0 0.3rem 1rem rgba(0,0,0,0.17)}.a1{margin:1px}.a2{margin:2px}.a3{margin:3px}.a4{margin:4px}.a5{margin:5px}.a6{margin:6px}.a7{margin:7
…
px}.a3991{margin:3991px}.a3992{margin:3992px}.a3993{margin:3993px}.a3994{margin:3994px}.a3995{margin:3995px}.a3996{margin:3996px}.a3997{margin:3997px}.a3998{margin:3998px}.a3999{margin:3999px}}.z{a:b}
```
