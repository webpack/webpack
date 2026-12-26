## tokenizes: tokens

```
length 1703520, sha256 fce1a30347fe2bbd
attr[3,5|-1,-1] attr[6,8|-1,-1] attr[9,11|-1,-1] attr[12,14|-1,-1] attr[15,17|-1,-1] attr[18,20|-1,-1] attr[21,23|-1,-1] attr[24,26|-1,-1] attr[27,29|-1,-1] attr[30,32|-1,-1] attr[33,36|-1,-1] attr[37
…
262023,262028|262030,262031|262029,262030|262031,262032]" attr[262033,262038|262040,262041|262039,262040|262041,262042]" open[262020,262043|262021,262022] close[262043,262047|262045,262046] end=262047
```

## parses: tree

```
length 5247356, sha256 9e7df3eafe9687f2
Document[0,262047]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,397] name="i" name[1,2]
…
b" name[262021,262022] content[262043,262043] startTag[262020,262043] endTag[262043,262047]
        attributes: Attribute[262023,262032] name="class" value="c" name[262023,262028] value[262030,262031]
```

## parses: errors

```
warning[0,393]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
length 394707, sha256 a374ce20068142a9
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
></i><b class="c" class="d"></b>
```

## prints {"mode":"minify"}: code

```
length 262035, sha256 5159770542d613c7
<i a0 a1 a2 a3 a4 a5 a6 a7 a8 a9 a10 a11 a12 a13 a14 a15 a16 a17 a18 a19 a20 a21 a22 a23 a24 a25 a26 a27 a28 a29 a30 a31 a32 a33 a34 a35 a36 a37 a38 a39 a40 a41 a42 a43 a44 a45 a46 a47 a48 a49 a50 a51
…
 a55 a56 a57 a58 a59 a60 a61 a62 a63 a64 a65 a66 a67 a68 a69 a70 a71 a72 a73 a74 a75 a76 a77 a78 a79 a80 a81 a82 a83 a84 a85 a86 a87 a88 a89 a90 a91 a92 a93 a94 a95 a96 a97 a98 a99></i><b class=c></b>
```

## prints {"mode":"copy"}: code

```
length 262047, sha256 db1b2d04df0c0e7d
<i a0 a1 a2 a3 a4 a5 a6 a7 a8 a9 a10 a11 a12 a13 a14 a15 a16 a17 a18 a19 a20 a21 a22 a23 a24 a25 a26 a27 a28 a29 a30 a31 a32 a33 a34 a35 a36 a37 a38 a39 a40 a41 a42 a43 a44 a45 a46 a47 a48 a49 a50 a51
…
 a58 a59 a60 a61 a62 a63 a64 a65 a66 a67 a68 a69 a70 a71 a72 a73 a74 a75 a76 a77 a78 a79 a80 a81 a82 a83 a84 a85 a86 a87 a88 a89 a90 a91 a92 a93 a94 a95 a96 a97 a98 a99></i><b class="c" class="d"></b>
```
