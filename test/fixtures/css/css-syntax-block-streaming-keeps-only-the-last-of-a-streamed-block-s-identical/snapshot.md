## tokenizes: tokens

```
length 700247, sha256 f37a5ffb0d269350
delim[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] semicolon[15,16] delim[16,17] whitespace[17,18] delim[18,19] ident[19,21] left-curly-bracket[21,22] ident[22,25] col
…
[57792,57798|57792,57796|57796,57798]integer right-curly-bracket[57798,57799] ident[57799,57804] colon[57804,57805] ident[57805,57808] semicolon[57808,57809] right-curly-bracket[57809,57810] end=57810
```

## parses: tree

```
length 1352827, sha256 f9200d77b7986a9a
Stylesheet[0,57810]
  rules: QualifiedRule[0,57810] block[5,57810]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="root"
    declarations[0]: Declaration[6,15] name="color" name
…
99"
      declarations: Declaration[57788,57798] name="top" name[57788,57791] value[57792,57798]
        value: Dimension[57792,57798] name="px" value=3000 integer name[57796,57798] value[57792,57796]
```

## prints {"mode":"beautify"}: code

```
length 99821, sha256 4248318db2012d3b
.root {
  color: red;
  & .m0 {
    top: 1px;
  }
  & .m1 {
    top: 2px;
  }
  & .m2 {
    top: 3px;
  }
  & .m3 {
    top: 4px;
  }
  & .m4 {
    top: 5px;
  }
  & .m5 {
    top: 6px;
  }
  & .m6 {

…
: 2995px;
  }
  & .m2995 {
    top: 2996px;
  }
  & .m2996 {
    top: 2997px;
  }
  & .m2997 {
    top: 2998px;
  }
  & .m2998 {
    top: 2999px;
  }
  & .m2999 {
    top: 3000px;
  }
  color: red;
}

```

## prints {"mode":"minify"}: code

```
length 57799, sha256 2c5696b07e9763f7
.root{& .m0{top:1px}& .m1{top:2px}& .m2{top:3px}& .m3{top:4px}& .m4{top:5px}& .m5{top:6px}& .m6{top:7px}& .m7{top:8px}& .m8{top:9px}& .m9{top:10px}& .m10{top:11px}& .m11{top:12px}& .m12{top:13px}& .m1
…
op:2991px}& .m2991{top:2992px}& .m2992{top:2993px}& .m2993{top:2994px}& .m2994{top:2995px}& .m2995{top:2996px}& .m2996{top:2997px}& .m2997{top:2998px}& .m2998{top:2999px}& .m2999{top:3000px}color:red}
```

## prints {"mode":"copy"}: code

```
length 57810, sha256 6796cfce0caf48d9
.root{color:red;& .m0{top:1px}& .m1{top:2px}& .m2{top:3px}& .m3{top:4px}& .m4{top:5px}& .m5{top:6px}& .m6{top:7px}& .m7{top:8px}& .m8{top:9px}& .m9{top:10px}& .m10{top:11px}& .m11{top:12px}& .m12{top:
…
p:2991px}& .m2991{top:2992px}& .m2992{top:2993px}& .m2993{top:2994px}& .m2994{top:2995px}& .m2995{top:2996px}& .m2996{top:2997px}& .m2997{top:2998px}& .m2998{top:2999px}& .m2999{top:3000px}color:red;}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 57799, sha256 2c5696b07e9763f7
.root{& .m0{top:1px}& .m1{top:2px}& .m2{top:3px}& .m3{top:4px}& .m4{top:5px}& .m5{top:6px}& .m6{top:7px}& .m7{top:8px}& .m8{top:9px}& .m9{top:10px}& .m10{top:11px}& .m11{top:12px}& .m12{top:13px}& .m1
…
op:2991px}& .m2991{top:2992px}& .m2992{top:2993px}& .m2993{top:2994px}& .m2994{top:2995px}& .m2995{top:2996px}& .m2996{top:2997px}& .m2997{top:2998px}& .m2998{top:2999px}& .m2999{top:3000px}color:red}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 703401, sha256 7f483a1f513f7f01
QualifiedRule[0,0] index=0 rangeOf:block=[5,0] fieldCount:declarations=0 fieldCount:rules=0
Declaration[6,15] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
Quali
…
ll fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
Declaration[57799,57808] index=1 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
```
