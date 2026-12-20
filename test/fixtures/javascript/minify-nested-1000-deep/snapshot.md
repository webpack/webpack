## tokenizes: tokens

```
length 209916, sha256 b8d51440a739c69a
name[0,1] =[1,2] name[2,3] +/-[3,4] name[4,5] +/-[5,6] name[6,7] +/-[7,8] name[8,9] +/-[9,10] name[10,11] +/-[11,12] name[12,13] +/-[13,14] name[14,15] +/-[15,16] name[16,17] +/-[17,18] name[18,19] +/
…
[17890,17894] :[17894,17895] name[17895,17899] :[17899,17900] name[17900,17904] :[17904,17905] name[17905,17909] :[17909,17910] name[17910,17911] ([17911,17912] )[17912,17913] ;[17913,17914] end=17914
```

## parses: tree

```
length 11504914, sha256 87a6a75c64b9e4f3
Program[0,17914] sourceType="module"
  body[0]: ExpressionStatement[0,2004]
    expression: AssignmentExpression[0,2003] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression
…
                                                                                                                                                                callee: Identifier[17910,17911] name="g"
```

## prints {"mode":"beautify"}: code

```
length 34060, sha256 efe424c002f53721
x =
  a + a + a + a + a + a + a + a + a + a + a + a + a + a + a + a + a + a + a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a +
  a 
…
67: l968: l969: l970: l971: l972: l973: l974: l975: l976: l977: l978: l979: l980: l981: l982: l983: l984: l985: l986: l987: l988: l989: l990: l991: l992: l993: l994: l995: l996: l997: l998: l999: g();
```

## prints {"mode":"minify"}: code

```
length 17910, sha256 4e755c4ea75b3118
x=a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+
…
:l961:l962:l963:l964:l965:l966:l967:l968:l969:l970:l971:l972:l973:l974:l975:l976:l977:l978:l979:l980:l981:l982:l983:l984:l985:l986:l987:l988:l989:l990:l991:l992:l993:l994:l995:l996:l997:l998:l999:g();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
length 10021, sha256 99cf262c1e73fae5
x=a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+
…
a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&a&&g(),g();
```

## prints {"mode":"copy"}: code

```
length 17914, sha256 1aa8745576190181
x=a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+a+
…
:l961:l962:l963:l964:l965:l966:l967:l968:l969:l970:l971:l972:l973:l974:l975:l976:l977:l978:l979:l980:l981:l982:l983:l984:l985:l986:l987:l988:l989:l990:l991:l992:l993:l994:l995:l996:l997:l998:l999:g();
```
