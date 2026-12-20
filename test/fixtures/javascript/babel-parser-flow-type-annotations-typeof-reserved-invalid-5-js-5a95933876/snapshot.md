## tokenizes: tokens

```
comment[0,8|2,8|0,2]// const[9,14] name[15,16] :[16,17] typeof[18,24] typeof[25,31] =[32,33] string[34,38|35,37]="hi" ;[38,39] end=40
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
