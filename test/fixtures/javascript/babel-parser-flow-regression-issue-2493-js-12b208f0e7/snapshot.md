## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] ([12,13] name[13,21] :[21,22] name[22,28] =[29,30] string[31,39|32,38]=" world" )[39,40] :[41,42] name[43,49] =>[50,52] {[53,54] name[57,64] .[64,65] name[65,68] ([68,69] string[69,76|70,75]="hello" +/-[77,78] name[79,87] )[87,88] ;[88,89] }[90,91] ;[91,92] name[94,99] ([99,100] )[100,101] ;[101,102] end=103
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,22]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:21)
```
