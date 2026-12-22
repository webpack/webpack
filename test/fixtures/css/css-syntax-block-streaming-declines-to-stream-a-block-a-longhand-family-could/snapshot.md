## tokenizes: tokens

```
length 793269, sha256 3de25402e3fb0a07
delim[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,10] colon[10,11] number[11,12]integer semicolon[12,13] ident[13,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,24] colon[24,25] n
…
14833|114833,114835]integer semicolon[114835,114836] ident[114836,114847] colon[114847,114848] dimension[114848,114851|114848,114849|114849,114851]integer right-curly-bracket[114851,114852] end=114852
```

## parses: tree

```
length 1546550, sha256 002ea94c9abdb94a
Stylesheet[0,114852]
  rules: QualifiedRule[0,114852] block[5,114852]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="root"
    declarations[0]: Declaration[6,12] name="--v0" na
…
s[9003]: Declaration[114836,114851] name="margin-left" name[114836,114847] value[114848,114851]
      value: Dimension[114848,114851] name="px" value=4 integer name[114849,114851] value[114848,114849]
```

## prints {"mode":"beautify"}: code

```
length 150872, sha256 023bb03f6515ecec
.root {
  --v0: 0;
  --v1: 1;
  --v2: 2;
  --v3: 3;
  --v4: 4;
  --v5: 5;
  --v6: 6;
  --v7: 7;
  --v8: 8;
  --v9: 9;
  --v10: 10;
  --v11: 11;
  --v12: 12;
  --v13: 13;
  --v14: 14;
  --v15: 15;
  --
…
-v8993: 8993;
  --v8994: 8994;
  --v8995: 8995;
  --v8996: 8996;
  --v8997: 8997;
  --v8998: 8998;
  --v8999: 8999;
  margin-top: 1px;
  margin-right: 2px;
  margin-bottom: 3px;
  margin-left: 4px;
}

```

## prints {"mode":"minify"}: code

```
length 114809, sha256 0024f0a05b536ed1
.root{--v0:0;--v1:1;--v2:2;--v3:3;--v4:4;--v5:5;--v6:6;--v7:7;--v8:8;--v9:9;--v10:10;--v11:11;--v12:12;--v13:13;--v14:14;--v15:15;--v16:16;--v17:17;--v18:18;--v19:19;--v20:20;--v21:21;--v22:22;--v23:2
…
86:8986;--v8987:8987;--v8988:8988;--v8989:8989;--v8990:8990;--v8991:8991;--v8992:8992;--v8993:8993;--v8994:8994;--v8995:8995;--v8996:8996;--v8997:8997;--v8998:8998;--v8999:8999;margin:1px 2px 3px 4px}
```

## prints {"mode":"copy"}: code

```
length 114852, sha256 c2789160df82a9ba
.root{--v0:0;--v1:1;--v2:2;--v3:3;--v4:4;--v5:5;--v6:6;--v7:7;--v8:8;--v9:9;--v10:10;--v11:11;--v12:12;--v13:13;--v14:14;--v15:15;--v16:16;--v17:17;--v18:18;--v19:19;--v20:20;--v21:21;--v22:22;--v23:2
…
989;--v8990:8990;--v8991:8991;--v8992:8992;--v8993:8993;--v8994:8994;--v8995:8995;--v8996:8996;--v8997:8997;--v8998:8998;--v8999:8999;margin-top:1px;margin-right:2px;margin-bottom:3px;margin-left:4px}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: code

```
length 114809, sha256 0024f0a05b536ed1
.root{--v0:0;--v1:1;--v2:2;--v3:3;--v4:4;--v5:5;--v6:6;--v7:7;--v8:8;--v9:9;--v10:10;--v11:11;--v12:12;--v13:13;--v14:14;--v15:15;--v16:16;--v17:17;--v18:18;--v19:19;--v20:20;--v21:21;--v22:22;--v23:2
…
86:8986;--v8987:8987;--v8988:8988;--v8989:8989;--v8990:8990;--v8991:8991;--v8992:8992;--v8993:8993;--v8994:8994;--v8995:8995;--v8996:8996;--v8997:8997;--v8998:8998;--v8999:8999;margin:1px 2px 3px 4px}
```

## prints {"mode":"minify","visit":{"types":["AtRule","QualifiedRule","Declaration"],"fields":["index","rangeOf:block","fieldCount:declarations","fieldCount:rules"]}}: visits

```
length 1016640, sha256 cfd546e570f36917
QualifiedRule[0,114852] index=0 rangeOf:block=[5,114852] fieldCount:declarations=9004 fieldCount:rules=0
Declaration[6,12] index=0 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Decl
…
f:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
Declaration[114836,114851] index=9003 rangeOf:block=null fieldCount:declarations=0 fieldCount:rules=0
/Declaration
/QualifiedRule
```
