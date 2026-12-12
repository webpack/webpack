## tokenizes: tokens

```
length 700338, sha256 682eec2a9e0827a9
delim[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,10] colon[10,11] number[11,12]integer semicolon[12,13] delim[13,14] whitespace[14,15] delim[15,16] ident[16,18] left-curly-bracket[18,19] ident[19
…
 colon[57799,57800] number[57800,57801]integer semicolon[57801,57802] ident[57802,57805] colon[57805,57806] number[57806,57807]integer semicolon[57807,57808] right-curly-bracket[57808,57809] end=57809
```

## parses: tree

```
length 1353013, sha256 f611ac302e500c01
Stylesheet[0,57809]
  rules: QualifiedRule[0,57809] block[5,57809]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="root"
    declarations[0]: Declaration[6,12] name="lead" name[
…
99"
      declarations: Declaration[57785,57795] name="top" name[57785,57788] value[57789,57795]
        value: Dimension[57789,57795] name="px" value=3000 integer name[57793,57795] value[57789,57793]
```

## prints {"mode":"beautify"}: code

```
length 99823, sha256 77e7477031e4abc9
.root {
  lead: 1;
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
5px;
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
  dup: 2;
  dup: 2;
}
```

## prints {"mode":"minify"}: code

```
length 57802, sha256 e3ca4f609df2d66c
.root{lead:1;& .m0{top:1px}& .m1{top:2px}& .m2{top:3px}& .m3{top:4px}& .m4{top:5px}& .m5{top:6px}& .m6{top:7px}& .m7{top:8px}& .m8{top:9px}& .m9{top:10px}& .m10{top:11px}& .m11{top:12px}& .m12{top:13p
…
90{top:2991px}& .m2991{top:2992px}& .m2992{top:2993px}& .m2993{top:2994px}& .m2994{top:2995px}& .m2995{top:2996px}& .m2996{top:2997px}& .m2997{top:2998px}& .m2998{top:2999px}& .m2999{top:3000px}dup:2}
```

## prints {"mode":"copy"}: code

```
length 57809, sha256 ee5fb1fe84edde95
.root{lead:1;& .m0{top:1px}& .m1{top:2px}& .m2{top:3px}& .m3{top:4px}& .m4{top:5px}& .m5{top:6px}& .m6{top:7px}& .m7{top:8px}& .m8{top:9px}& .m9{top:10px}& .m10{top:11px}& .m11{top:12px}& .m12{top:13p
…
2991px}& .m2991{top:2992px}& .m2992{top:2993px}& .m2993{top:2994px}& .m2994{top:2995px}& .m2995{top:2996px}& .m2996{top:2997px}& .m2997{top:2998px}& .m2998{top:2999px}& .m2999{top:3000px}dup:2;dup:2;}
```
