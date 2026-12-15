## tokenizes: tokens

```
length 1604349, sha256 372d9a228c5b80ea
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] delim[23,24] ident[24,26] left
…
[163596,163599] delim[163599,163600] ident[163600,163601] left-curly-bracket[163601,163602] ident[163602,163603] colon[163603,163604] ident[163604,163605] right-curly-bracket[163605,163606] end=163606
```

## parses: tree

```
length 2930786, sha256 be6eda2931ee7daa
Stylesheet[0,163606]
  rules[0]: AtRule[0,81804] name="media" name[1,6] block[22,81804]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,17
…
600] value="."
    prelude[1]: Ident[163600,163601] value="z"
    declarations: Declaration[163602,163605] name="a" name[163602,163603] value[163604,163605]
      value: Ident[163604,163605] value="b"
```

## prints {"mode":"beautify"}: code

```
length 275618, sha256 5c06907ad7be784a
@media (min-width: 1px) {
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
x;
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
length 163594, sha256 7582dabe81f64b29
@media (width>=1px){.a0{margin:0}.a1{margin:1px}.a2{margin:2px}.a3{margin:3px}.a4{margin:4px}.a5{margin:5px}.a6{margin:6px}.a7{margin:7px}.a8{margin:8px}.a9{margin:9px}.a10{margin:10px}.a11{margin:11p
…
px}.a3991{margin:3991px}.a3992{margin:3992px}.a3993{margin:3993px}.a3994{margin:3994px}.a3995{margin:3995px}.a3996{margin:3996px}.a3997{margin:3997px}.a3998{margin:3998px}.a3999{margin:3999px}}.z{a:b}
```

## prints {"mode":"copy"}: code

```
length 163606, sha256 8c6e1ef2c8142b12
@media (min-width:1px){.a0{margin:0px}.a1{margin:1px}.a2{margin:2px}.a3{margin:3px}.a4{margin:4px}.a5{margin:5px}.a6{margin:6px}.a7{margin:7px}.a8{margin:8px}.a9{margin:9px}.a10{margin:10px}.a11{margi
…
.a3991{margin:3991px}.a3992{margin:3992px}.a3993{margin:3993px}.a3994{margin:3994px}.a3995{margin:3995px}.a3996{margin:3996px}.a3997{margin:3997px}.a3998{margin:3998px}.a3999{margin:3999px}}
 
.z{a:b}
```
