## tokenizes: tokens

```
length 700217, sha256 0fb2ecbc35d15c5a
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,15] left-curly-bracket[15,16] delim[16,17] whitespace[17,18] delim[18,19] ident[19,21] left-curly-bracket[21,22]
…
ident[57788,57791] colon[57791,57792] dimension[57792,57798|57792,57796|57796,57798]integer right-curly-bracket[57798,57799] right-curly-bracket[57799,57800] right-curly-bracket[57800,57801] end=57801
```

## parses: tree

```
length 1394691, sha256 49b7358d79c7ab94
Stylesheet[0,57801]
  rules: AtRule[0,57801] name="keyframes" name[1,10] block[12,57801]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,
…
        declarations: Declaration[57788,57798] name="top" name[57788,57791] value[57792,57798]
          value: Dimension[57792,57798] name="px" value=3000 integer name[57796,57798] value[57792,57796]
```

## prints {"mode":"beautify"}: code

```
length 117810, sha256 133c0b0e26b28ec1
@keyframes k {
  to {
    & .x0 {
      top: 1px;
    }
    & .x1 {
      top: 2px;
    }
    & .x2 {
      top: 3px;
    }
    & .x3 {
      top: 4px;
    }
    & .x4 {
      top: 5px;
    }
    & .x
…
 .x2995 {
      top: 2996px;
    }
    & .x2996 {
      top: 2997px;
    }
    & .x2997 {
      top: 2998px;
    }
    & .x2998 {
      top: 2999px;
    }
    & .x2999 {
      top: 3000px;
    }
  }
}
```

## prints {"mode":"minify"}: code

```
length 57801, sha256 acd7ec0e4685cf7f
@keyframes k{to{& .x0{top:1px}& .x1{top:2px}& .x2{top:3px}& .x3{top:4px}& .x4{top:5px}& .x5{top:6px}& .x6{top:7px}& .x7{top:8px}& .x8{top:9px}& .x9{top:10px}& .x10{top:11px}& .x11{top:12px}& .x12{top:
…
.x2990{top:2991px}& .x2991{top:2992px}& .x2992{top:2993px}& .x2993{top:2994px}& .x2994{top:2995px}& .x2995{top:2996px}& .x2996{top:2997px}& .x2997{top:2998px}& .x2998{top:2999px}& .x2999{top:3000px}}}
```

## prints {"mode":"copy"}: code

```
length 57801, sha256 acd7ec0e4685cf7f
@keyframes k{to{& .x0{top:1px}& .x1{top:2px}& .x2{top:3px}& .x3{top:4px}& .x4{top:5px}& .x5{top:6px}& .x6{top:7px}& .x7{top:8px}& .x8{top:9px}& .x9{top:10px}& .x10{top:11px}& .x11{top:12px}& .x12{top:
…
.x2990{top:2991px}& .x2991{top:2992px}& .x2992{top:2993px}& .x2993{top:2994px}& .x2994{top:2995px}& .x2995{top:2996px}& .x2996{top:2997px}& .x2997{top:2998px}& .x2998{top:2999px}& .x2999{top:3000px}}}
```
