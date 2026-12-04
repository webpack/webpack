## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,14] ,[14,15] name[16,19] =[20,21] num[22,24] ;[24,25] export[26,32] {[33,34] name[35,38] name[39,41] string[42,56|43,55]="\ud800\udbff" }[57,58] comment[59,74|61,74|59,61]// export[75,81] {[82,83] name[84,87] name[88,90] string[91,105|92,104]="􏿿" }[106,107] comment[108,127|110,127|108,110]// end=128
```

## parses: tree

```
undefined
```

## parses: errors

```
error[42,56]:module-export-name-has-lone-surrogate
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: An export name cannot include a lone surrogate. (2:16)
```
