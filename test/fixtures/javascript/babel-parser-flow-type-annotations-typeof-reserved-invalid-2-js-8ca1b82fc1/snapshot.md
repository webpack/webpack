## tokenizes: tokens

```
comment[0,8|2,8|0,2]// const[9,14] name[15,16] :[16,17] typeof[18,24] name[25,29] .[29,30] name[30,39] =[40,41] string[42,46|43,45]="hi" ;[46,47] end=48
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,17]:declaration-missing-initializer
```

## prints {"mode":"beautify"}: code

```
throws: Missing initializer in const declaration (2:7)
```
