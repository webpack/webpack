## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,6] exit:data[0,6] enter:link[6,14] enter:label-link[6,12] enter:label-marker[6,7] exit:label-marker[6,7] enter:label-text[7,11] enter:chunk-text[7,11] enter:data[7,8] exit:data[7,8] enter:emphasis[8,11] enter:attention-sequence[8,9] exit:attention-sequence[8,9] enter:chunk-text[9,10] enter:data[9,10] exit:data[9,10] exit:chunk-text[9,10] enter:attention-sequence[10,11] exit:attention-sequence[10,11] exit:emphasis[8,11] exit:chunk-text[7,11] exit:label-text[7,11] enter:label-marker[11,12] exit:label-marker[11,12] exit:label-link[6,12] enter:resource[12,14] enter:resource-destination[13,13] exit:resource-destination[13,13] exit:resource[12,14] exit:link[6,14] exit:chunk-text[0,14] exit:paragraph[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: Definition[0,15] name="^x" value="^x" url[6,14]
```

## prints {"mode":"beautify"}: code

```
[^x]: <[**x*]()>
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
[^x]:

[**x*](<>)
```

## prints {"mode":"copy"}: code

```
[^x]:
[**x*]()

```
