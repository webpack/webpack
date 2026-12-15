## tokenizes: tokens

```
length 1604680, sha256 89aabbc82b7777e4
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] delim[23,24] ident[24,26] left
…
[163667,163668] delim[163668,163669] ident[163669,163670] left-curly-bracket[163670,163671] ident[163671,163672] colon[163672,163673] ident[163673,163674] right-curly-bracket[163674,163675] end=163675
```

## parses: tree

```
length 2931451, sha256 264d58d7b580c08b
Stylesheet[0,163675]
  rules[0]: AtRule[0,81878] name="media" name[1,6] block[22,81878]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,17
…
669] value="."
    prelude[1]: Ident[163669,163670] value="z"
    declarations: Declaration[163671,163674] name="a" name[163671,163672] value[163673,163674]
      value: Ident[163673,163674] value="b"
```

## prints {"mode":"beautify"}: code

```
length 275690, sha256 2ae7596e119f5e26
@media (min-width: 1px) {
  .a0 {
    background: no-repeat url(https://example.com/\)\).jpg),
    no-repeat url(other.png);
  }
  .a1 {
    margin: 1px;
  }
  .a2 {
    margin: 2px;
  }
  .a3 {
    m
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
length 163665, sha256 b17b2b425ae9cbae
@media (width>=1px){.a0{background:no-repeat url(https://example.com/\)\).jpg),no-repeat url(other.png)}.a1{margin:1px}.a2{margin:2px}.a3{margin:3px}.a4{margin:4px}.a5{margin:5px}.a6{margin:6px}.a7{ma
…
px}.a3991{margin:3991px}.a3992{margin:3992px}.a3993{margin:3993px}.a3994{margin:3994px}.a3995{margin:3995px}.a3996{margin:3996px}.a3997{margin:3997px}.a3998{margin:3998px}.a3999{margin:3999px}}.z{a:b}
```

## prints {"mode":"beautify","printWidth":120,"tabWidth":4,"source":"input.css"}: code

```
length 339692, sha256 9d6cf4ef79919a33
@media (min-width: 1px) {
    .a0 {
        background: no-repeat url(https://example.com/\)\).jpg),
    no-repeat url(other.png);
    }
    .a1 {
        margin: 1px;
    }
    .a2 {
        margin: 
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
length 163675, sha256 bda27a680945f861
@media (min-width:1px){.a0{background:no-repeat url(https://example.com/\)\).jpg),
    no-repeat url(other.png)}.a1{margin:1px}.a2{margin:2px}.a3{margin:3px}.a4{margin:4px}.a5{margin:5px}.a6{margin:6p
…
px}.a3991{margin:3991px}.a3992{margin:3992px}.a3993{margin:3993px}.a3994{margin:3994px}.a3995{margin:3995px}.a3996{margin:3996px}.a3997{margin:3997px}.a3998{margin:3998px}.a3999{margin:3999px}}.z{a:b}
```
