## tokenizes: tokens

```
name[0,8] class[9,14] name[15,17] {[18,19] }[19,20] name[21,28] name[29,37] class[38,43] name[44,46] {[47,48] }[48,49] export[50,56] name[57,65] class[66,71] name[72,74] {[75,76] }[76,77] comment[78,132|80,132|78,80]// export[133,139] default[140,147] name[148,156] class[157,162] {[163,164] }[165,166] export[167,173] default[174,181] name[182,190] class[191,196] name[197,199] {[200,201] }[202,203] comment[204,254|206,254|204,206]// export[255,261] default[262,269] name[270,278] class[279,284] name[285,287] {[288,289] name[290,298] name[299,302] ([302,303] )[303,304] :[304,305] void[306,310] ;[310,311] }[312,313] end=314
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
