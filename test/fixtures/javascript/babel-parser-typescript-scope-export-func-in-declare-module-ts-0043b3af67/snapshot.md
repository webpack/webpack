## tokenizes: tokens

```
name[0,7] name[8,14] string[15,19|16,18]="m2" {[20,21] export[26,32] name[33,42] name[43,44] {[45,46] name[55,64] name[65,66] {[67,68] }[69,70] }[75,76] function[81,89] name[90,91] ([91,92] )[92,93] ;[93,94] export[99,105] {[106,107] name[108,109] name[110,112] name[113,114] }[115,116] ;[116,117] function[122,130] name[131,132] ([132,133] )[133,134] :[134,135] name[136,137] .[137,138] name[138,139] ;[139,140] }[141,142] name[144,151] name[152,158] string[159,163|160,162]="m2" {[164,165] function[170,178] name[179,181] ([181,182] )[182,183] :[183,184] name[185,186] .[186,187] name[187,188] ;[188,189] }[190,191] end=192
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
