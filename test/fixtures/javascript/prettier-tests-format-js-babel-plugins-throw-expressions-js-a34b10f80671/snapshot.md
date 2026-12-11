## tokenizes: tokens

```
comment[0,83|2,81|0,2]/* ([85,86] )[86,87] =>[88,90] throw[91,96] new[97,100] name[101,106] ([106,107] string[107,109|108,108]="" )[109,110] end=111
```

## parses: tree

```
undefined
```

## parses: errors

```
error[91,96]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (5:6)
```
