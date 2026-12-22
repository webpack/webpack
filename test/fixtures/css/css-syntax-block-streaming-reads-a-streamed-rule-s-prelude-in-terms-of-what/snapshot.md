## tokenizes: tokens

```
length 700225, sha256 5c34949f1fa2cd0e
at-keyword[0,10|1,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,17] left-curly-bracket[17,18] delim[18,19] whitespace[19,20] delim[20,21] ident[21,23] left-curly-bracket[23,24]
…
ident[57790,57793] colon[57793,57794] dimension[57794,57800|57794,57798|57798,57800]integer right-curly-bracket[57800,57801] right-curly-bracket[57801,57802] right-curly-bracket[57802,57803] end=57803
```

## parses: tree

```
length 1394701, sha256 9c5fb64bf3c7585f
Stylesheet[0,57803]
  rules: AtRule[0,57803] name="keyframes" name[1,10] block[12,57803]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,12] value="k"
    rules: QualifiedRule[13,
…
        declarations: Declaration[57790,57800] name="top" name[57790,57793] value[57794,57800]
          value: Dimension[57794,57800] name="px" value=3000 integer name[57798,57800] value[57794,57798]
```

## prints {"mode":"beautify"}: code

```
length 117813, sha256 a1636b4d1e479ff7
@keyframes k {
  from {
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
    & 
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
length 57801, sha256 5f76dcc876941854
@keyframes k{0%{& .x0{top:1px}& .x1{top:2px}& .x2{top:3px}& .x3{top:4px}& .x4{top:5px}& .x5{top:6px}& .x6{top:7px}& .x7{top:8px}& .x8{top:9px}& .x9{top:10px}& .x10{top:11px}& .x11{top:12px}& .x12{top:
…
.x2990{top:2991px}& .x2991{top:2992px}& .x2992{top:2993px}& .x2993{top:2994px}& .x2994{top:2995px}& .x2995{top:2996px}& .x2996{top:2997px}& .x2997{top:2998px}& .x2998{top:2999px}& .x2999{top:3000px}}}
```

## prints {"mode":"copy"}: code

```
length 57803, sha256 a6e6e60fafbcf222
@keyframes k{from{& .x0{top:1px}& .x1{top:2px}& .x2{top:3px}& .x3{top:4px}& .x4{top:5px}& .x5{top:6px}& .x6{top:7px}& .x7{top:8px}& .x8{top:9px}& .x9{top:10px}& .x10{top:11px}& .x11{top:12px}& .x12{to
…
.x2990{top:2991px}& .x2991{top:2992px}& .x2992{top:2993px}& .x2993{top:2994px}& .x2994{top:2995px}& .x2995{top:2996px}& .x2996{top:2997px}& .x2997{top:2998px}& .x2998{top:2999px}& .x2999{top:3000px}}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 57801, sha256 5f76dcc876941854
@keyframes k{0%{& .x0{top:1px}& .x1{top:2px}& .x2{top:3px}& .x3{top:4px}& .x4{top:5px}& .x5{top:6px}& .x6{top:7px}& .x7{top:8px}& .x8{top:9px}& .x9{top:10px}& .x10{top:11px}& .x11{top:12px}& .x12{top:
…
.x2990{top:2991px}& .x2991{top:2992px}& .x2992{top:2993px}& .x2993{top:2994px}& .x2994{top:2995px}& .x2995{top:2996px}& .x2996{top:2997px}& .x2997{top:2998px}& .x2998{top:2999px}& .x2999{top:3000px}}}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 703289, sha256 3a3530ef61b3fb0f
AtRule[0,10] index=0 rangeOf:block=[12,10] fieldCount:declarations=0 fieldCount:rules=0
QualifiedRule[13,13] index=0 rangeOf:block=[17,13] fieldCount:declarations=0 fieldCount:rules=0
QualifiedRule[18
…
,57801] fieldCount:declarations=1 fieldCount:rules=0
Declaration[57790,57800] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
/QualifiedRule
/AtRule
```
