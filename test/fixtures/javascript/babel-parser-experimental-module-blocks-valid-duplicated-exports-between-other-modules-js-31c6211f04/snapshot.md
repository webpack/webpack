## tokenizes: tokens

```
export[0,6] const[7,12] name[13,16] =[17,18] string[19,24|20,23]="foo" ;[24,25] const[26,31] name[32,34] =[35,36] name[37,43] {[44,45] export[46,52] const[53,58] name[59,62] =[63,64] string[65,70|66,69]="foo" }[71,72] ;[72,73] const[74,79] name[80,82] =[83,84] name[85,91] {[92,93] export[94,100] const[101,106] name[107,110] =[111,112] string[113,118|114,117]="foo" }[119,120] ;[120,121] end=122
```

## parses: tree

```
undefined
```

## parses: errors

```
error[44,45]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:18)
```
