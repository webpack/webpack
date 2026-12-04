## tokenizes: tokens

```
name[0,1] name[2,11] name[12,13] ;[13,14] name[15,16] </>/<=/>=[17,18] name[19,20] name[21,30] name[31,38] ;[38,39] comment[40,69|42,69|40,42]// ([70,71] name[71,72] name[73,82] name[83,86] )[86,87] =[88,89] null[90,94] ;[94,95] [[96,97] ([97,98] name[98,99] name[100,109] name[110,113] )[113,114] ][114,115] =[116,117] name[118,119] ;[119,120] end=121
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:2)
```
