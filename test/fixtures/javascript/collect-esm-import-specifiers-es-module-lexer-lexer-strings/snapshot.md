## tokenizes: tokens

```
string[7,9|8,8]="" ;[9,10] `[17,18] template[18,27] ${[27,29] import[40,46] ([46,47] `[47,48] template[48,53] ${[53,55] import[56,62] ([62,63] name[63,64] )[64,65] }[65,66] template[66,66] `[66,67] )[67,68] ;[68,69] comment[70,104|72,102|70,72]/* }[113,114] template[114,121] `[121,122] export[129,135] {[136,137] name[138,139] }[140,141] end=146
```

## parses: tree

```
undefined
```

## parses: errors

```
error[68,69]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (5:38)
```
