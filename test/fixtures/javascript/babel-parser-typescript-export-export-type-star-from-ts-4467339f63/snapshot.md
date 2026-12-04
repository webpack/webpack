## tokenizes: tokens

```
export[0,6] name[7,11] *[12,13] name[14,18] string[19,26|20,25]="./mod" ;[26,27] export[28,34] name[35,39] *[40,41] name[42,44] name[45,47] name[48,52] string[53,60|54,59]="./mod" ;[60,61] comment[62,120|64,120|62,64]// comment[121,172|123,172|121,123]// export[173,179] name[180,184] *[185,186] name[187,189] string[190,195|191,194]="ns2" name[196,200] string[201,208|202,207]="./mod" ;[208,209] end=210
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
