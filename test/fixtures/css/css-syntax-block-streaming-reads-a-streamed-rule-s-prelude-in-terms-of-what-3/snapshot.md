## tokenizes: tokens

```
length 700062, sha256 9aa6e3bb56157aa6
delim[0,1] ident[1,5] left-curly-bracket[5,6] delim[6,7] whitespace[7,8] delim[8,9] ident[9,11] left-curly-bracket[11,12] ident[12,15] colon[15,16] dimension[16,19|16,17|17,19]integer right-curly-brac
…
 left-curly-bracket[57777,57778] ident[57778,57781] colon[57781,57782] dimension[57782,57788|57782,57786|57786,57788]integer right-curly-bracket[57788,57789] right-curly-bracket[57789,57790] end=57790
```

## parses: tree

```
length 1352515, sha256 9e9887dd9b9ced2c
Stylesheet[0,57790]
  rules: QualifiedRule[0,57790] block[5,57790]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="from"
    rules[0]: QualifiedRule[6,20] block[11,20]
      pre
…
99"
      declarations: Declaration[57778,57788] name="top" name[57778,57781] value[57782,57788]
        value: Dimension[57782,57788] name="px" value=3000 integer name[57786,57788] value[57782,57786]
```

## prints {"mode":"beautify"}: code

```
length 99792, sha256 4dc55cef0af283b6
.from {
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
  & .x5 {
    top: 6px;
  }
  & .x6 {
    top: 7px;

…
x2994 {
    top: 2995px;
  }
  & .x2995 {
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
```

## prints {"mode":"minify"}: code

```
length 57790, sha256 e95636b4a2a92c27
.from{& .x0{top:1px}& .x1{top:2px}& .x2{top:3px}& .x3{top:4px}& .x4{top:5px}& .x5{top:6px}& .x6{top:7px}& .x7{top:8px}& .x8{top:9px}& .x9{top:10px}& .x10{top:11px}& .x11{top:12px}& .x12{top:13px}& .x1
…
 .x2990{top:2991px}& .x2991{top:2992px}& .x2992{top:2993px}& .x2993{top:2994px}& .x2994{top:2995px}& .x2995{top:2996px}& .x2996{top:2997px}& .x2997{top:2998px}& .x2998{top:2999px}& .x2999{top:3000px}}
```

## prints {"mode":"copy"}: code

```
length 57790, sha256 e95636b4a2a92c27
.from{& .x0{top:1px}& .x1{top:2px}& .x2{top:3px}& .x3{top:4px}& .x4{top:5px}& .x5{top:6px}& .x6{top:7px}& .x7{top:8px}& .x8{top:9px}& .x9{top:10px}& .x10{top:11px}& .x11{top:12px}& .x12{top:13px}& .x1
…
 .x2990{top:2991px}& .x2991{top:2992px}& .x2992{top:2993px}& .x2993{top:2994px}& .x2994{top:2995px}& .x2995{top:2996px}& .x2996{top:2997px}& .x2997{top:2998px}& .x2998{top:2999px}& .x2999{top:3000px}}
```
