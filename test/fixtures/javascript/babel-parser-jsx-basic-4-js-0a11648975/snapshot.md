## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,2] name[3,4] =[4,5] {[5,6] string[6,9|7,8]=" " }[9,10] name[11,12] =[12,13] string[13,16|14,15]=" " name[17,18] =[18,19] string[19,26|20,25]="&amp;" name[27,28] =[28,29] string[29,37|30,36]="&ampr;" /[38,39] </>/<=/>=[39,40] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
