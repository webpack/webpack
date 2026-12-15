## tokenizes: tokens

```
length 1604706, sha256 511f334008b32636
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] delim[23,24] ident[24,26] left
…
[163664,163665] delim[163665,163666] ident[163666,163667] left-curly-bracket[163667,163668] ident[163668,163669] colon[163669,163670] ident[163670,163671] right-curly-bracket[163671,163672] end=163672
```

## parses: tree

```
length 2931517, sha256 29aea3cbd2dd5b92
Stylesheet[0,163672]
  rules[0]: AtRule[0,81875] name="media" name[1,6] block[22,81875]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,17
…
666] value="."
    prelude[1]: Ident[163666,163667] value="z"
    declarations: Declaration[163668,163671] name="a" name[163668,163669] value[163670,163671]
      value: Ident[163670,163671] value="b"
```

## prints {"mode":"beautify"}: code

```
length 275693, sha256 fce125374a663e93
@media (min-width: 1px) {
  .a0 {
    background: transparent url(/long/path/to/dummy-image.svg) 1000px center
      no-repeat;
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
length 163660, sha256 6f2c59117240cd38
@media (width>=1px){.a0{background:#0000 url(/long/path/to/dummy-image.svg)1000px center no-repeat}.a1{margin:1px}.a2{margin:2px}.a3{margin:3px}.a4{margin:4px}.a5{margin:5px}.a6{margin:6px}.a7{margin:
…
px}.a3991{margin:3991px}.a3992{margin:3992px}.a3993{margin:3993px}.a3994{margin:3994px}.a3995{margin:3995px}.a3996{margin:3996px}.a3997{margin:3997px}.a3998{margin:3998px}.a3999{margin:3999px}}.z{a:b}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
length 275699, sha256 2be8e97031a89c18
@media (min-width: 1px) {
  .a0 {
    background: transparent
      url(/long/path/to/dummy-image.svg)
      1000px center no-repeat;
  }
  .a1 {
    margin: 1px;
  }
  .a2 {
    margin: 2px;
  }
  .a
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

## prints {"mode":"beautify","printWidth":120,"tabWidth":4,"source":"input.css"}: code

```
length 339689, sha256 9b75f48f2c906965
@media (min-width: 1px) {
    .a0 {
        background: transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat;
    }
    .a1 {
        margin: 1px;
    }
    .a2 {
        margin: 2px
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
length 163672, sha256 5d150608107cbadb
@media (min-width:1px){.a0{background:transparent url(/long/path/to/dummy-image.svg) 1000px center no-repeat}.a1{margin:1px}.a2{margin:2px}.a3{margin:3px}.a4{margin:4px}.a5{margin:5px}.a6{margin:6px}.
…
px}.a3991{margin:3991px}.a3992{margin:3992px}.a3993{margin:3993px}.a3994{margin:3994px}.a3995{margin:3995px}.a3996{margin:3996px}.a3997{margin:3997px}.a3998{margin:3998px}.a3999{margin:3999px}}.z{a:b}
```
