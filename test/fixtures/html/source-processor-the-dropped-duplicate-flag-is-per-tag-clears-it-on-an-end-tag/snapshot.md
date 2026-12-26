## tokenizes: tokens

```
length 1703533, sha256 b2a65b0b28bb1c86
attr[3,5|-1,-1] attr[6,8|-1,-1] attr[9,11|-1,-1] attr[12,14|-1,-1] attr[15,17|-1,-1] attr[18,20|-1,-1] attr[21,23|-1,-1] attr[24,26|-1,-1] attr[27,29|-1,-1] attr[30,32|-1,-1] attr[33,36|-1,-1] attr[37
…
|262031,262032|262030,262031|262032,262033]" attr[262034,262039|262041,262042|262040,262041|262042,262043]" warning[262020,262044]:end-tag-with-attributes close[262020,262044|262022,262023] end=262044
```

## parses: tree

```
length 5247103, sha256 203ff7589736c472
Document[0,262044]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,397] name="i" name[1,2]
…
4,262007] name="a97" name[262004,262007]
        attributes[98]: Attribute[262008,262011] name="a98" name[262008,262011]
        attributes[99]: Attribute[262012,262015] name="a99" name[262012,262015]
```

## parses: errors

```
warning[0,393]:expected-doctype-but-got-start-tag warning[262020,262044]:end-tag-with-attributes warning[262020,262044]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
length 394680, sha256 0d1476fd0b9e78e9
<i
  a0
  a1
  a2
  a3
  a4
  a5
  a6
  a7
  a8
  a9
  a10
  a11
  a12
  a13
  a14
  a15
  a16
  a17
  a18
  a19
  a20
  a21
  a22
  a23
  a24
  a25
  a26
  a27
  a28
  a29
  a30
  a31
  a32
  a33
  a
…
67
  a68
  a69
  a70
  a71
  a72
  a73
  a74
  a75
  a76
  a77
  a78
  a79
  a80
  a81
  a82
  a83
  a84
  a85
  a86
  a87
  a88
  a89
  a90
  a91
  a92
  a93
  a94
  a95
  a96
  a97
  a98
  a99
></i>
```

## prints {"mode":"minify"}: code

```
length 262020, sha256 4adebc6bdbfabc18
<i a0 a1 a2 a3 a4 a5 a6 a7 a8 a9 a10 a11 a12 a13 a14 a15 a16 a17 a18 a19 a20 a21 a22 a23 a24 a25 a26 a27 a28 a29 a30 a31 a32 a33 a34 a35 a36 a37 a38 a39 a40 a41 a42 a43 a44 a45 a46 a47 a48 a49 a50 a51
…
a51 a52 a53 a54 a55 a56 a57 a58 a59 a60 a61 a62 a63 a64 a65 a66 a67 a68 a69 a70 a71 a72 a73 a74 a75 a76 a77 a78 a79 a80 a81 a82 a83 a84 a85 a86 a87 a88 a89 a90 a91 a92 a93 a94 a95 a96 a97 a98 a99></i>
```

## prints {"mode":"copy"}: code

```
length 262044, sha256 a6da07da2b2f6384
<i a0 a1 a2 a3 a4 a5 a6 a7 a8 a9 a10 a11 a12 a13 a14 a15 a16 a17 a18 a19 a20 a21 a22 a23 a24 a25 a26 a27 a28 a29 a30 a31 a32 a33 a34 a35 a36 a37 a38 a39 a40 a41 a42 a43 a44 a45 a46 a47 a48 a49 a50 a51
…
a57 a58 a59 a60 a61 a62 a63 a64 a65 a66 a67 a68 a69 a70 a71 a72 a73 a74 a75 a76 a77 a78 a79 a80 a81 a82 a83 a84 a85 a86 a87 a88 a89 a90 a91 a92 a93 a94 a95 a96 a97 a98 a99></i></b class="c" class="d">
```
