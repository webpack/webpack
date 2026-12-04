## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] ,[10,11] comment[12,19|14,17|12,14]/* }[20,21] name[22,24] name[25,27] name[28,32] string[33,36|34,35]="x" ;[36,37] export[38,44] {[45,46] name[47,48] ,[48,49] comment[50,57|52,55|50,52]/* }[58,59] name[60,62] name[63,66] name[67,71] string[72,75|73,74]="x" ;[75,76] end=77
```

## parses: tree

```
undefined
```

## parses: errors

```
error[22,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:22)
```
