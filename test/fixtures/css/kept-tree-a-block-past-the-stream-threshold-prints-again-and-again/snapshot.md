## tokenizes: tokens

```
length 1604296, sha256 b3655f67750d9d7a
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] delim[23,24] ident[24,26] left
…
[163593,163594] delim[163594,163595] ident[163595,163596] left-curly-bracket[163596,163597] ident[163597,163598] colon[163598,163599] ident[163599,163600] right-curly-bracket[163600,163601] end=163601
```

## parses: tree

```
length 2930783, sha256 b8771686e92eebe0
Stylesheet[0,163601]
  rules[0]: AtRule[0,81804] name="media" name[1,6] block[22,81804]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,17
…
595] value="."
    prelude[1]: Ident[163595,163596] value="z"
    declarations: Declaration[163597,163600] name="a" name[163597,163598] value[163599,163600]
      value: Ident[163599,163600] value="b"
```

## prints {"mode":"beautify"}: code

```
length 275612, sha256 0a0b8b3492edcdf1
@media (min-width:1px) {
  .a0 {
    margin: 0px;
  }
  .a1 {
    margin: 1px;
  }
  .a2 {
    margin: 2px;
  }
  .a3 {
    margin: 3px;
  }
  .a4 {
    margin: 4px;
  }
  .a5 {
    margin: 5px;
  }
 
…
94px;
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
}.z {
  a: b;
}
```

## prints {"mode":"minify"}: code

```
length 163594, sha256 7582dabe81f64b29
@media (width>=1px){.a0{margin:0}.a1{margin:1px}.a2{margin:2px}.a3{margin:3px}.a4{margin:4px}.a5{margin:5px}.a6{margin:6px}.a7{margin:7px}.a8{margin:8px}.a9{margin:9px}.a10{margin:10px}.a11{margin:11p
…
px}.a3991{margin:3991px}.a3992{margin:3992px}.a3993{margin:3993px}.a3994{margin:3994px}.a3995{margin:3995px}.a3996{margin:3996px}.a3997{margin:3997px}.a3998{margin:3998px}.a3999{margin:3999px}}.z{a:b}
```

## prints {"mode":"copy"}: code

```
length 163601, sha256 a2045432e261af5c
@media (min-width:1px){.a0{margin:0px}.a1{margin:1px}.a2{margin:2px}.a3{margin:3px}.a4{margin:4px}.a5{margin:5px}.a6{margin:6px}.a7{margin:7px}.a8{margin:8px}.a9{margin:9px}.a10{margin:10px}.a11{margi
…
px}.a3991{margin:3991px}.a3992{margin:3992px}.a3993{margin:3993px}.a3994{margin:3994px}.a3995{margin:3995px}.a3996{margin:3996px}.a3997{margin:3997px}.a3998{margin:3998px}.a3999{margin:3999px}}.z{a:b}
```
