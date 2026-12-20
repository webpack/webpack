## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] name[4,5] +/-[6,7] comment[9,13|11,13|9,11]// name[16,17] }[18,19] template[19,21] ${[21,23] name[23,24] comment[25,35|27,35|25,27]// }[36,37] template[37,39] ${[39,41] name[41,42] comment[43,56|45,54|43,45]/* }[56,57] template[57,59] ${[59,61] comment[61,74|63,72|61,63]/* name[75,76] comment[77,90|79,88|77,79]/* }[90,91] template[91,93] ${[93,95] comment[95,105|97,105|95,97]// name[106,107] comment[108,117|110,117|108,110]// }[118,119] template[119,121] ${[121,123] comment[123,183|125,183|123,125]// name[184,196] .[196,197] name[197,208] ([208,209] string[209,216|210,215]="story" )[216,217] }[217,218] template[218,219] `[219,220] ;[220,221] </>/<=/>=[223,224] name[224,227] </>/<=/>=[227,228] {[229,230] name[230,242] .[242,243] name[243,254] ([254,255] string[255,262|256,261]="story" )[262,263] comment[264,324|266,324|264,266]// }[325,326] </>/<=/>=[327,328] error[329,334]:unterminated-reg-exp end=329
```

## parses: tree

```
undefined
```

## parses: errors

```
error[223,224]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (21:0)
```
