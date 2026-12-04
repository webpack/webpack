## tokenizes: tokens

```
comment[0,19|2,17|0,2]/* import[19,25] name[26,30] name[31,35] string[36,42|37,41]="util" ;[42,43] comment[45,47|47,47|45,47]// function[48,56] name[57,58] ([58,59] )[59,60] {[61,62] }[63,64] comment[72,76|74,74|72,74]/* comment[83,87|85,87|83,85]// comment[94,101|96,99|94,96]/* comment[108,145|110,143|108,110]/* export[145,151] {[152,153] name[154,155] }[156,157] function[165,173] ([174,175] )[175,176] {[177,178] comment[187,192|189,190|187,189]/* }[199,200] end=205
```

## parses: tree

```
undefined
```

## parses: errors

```
error[174,175]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (17:15)
```
