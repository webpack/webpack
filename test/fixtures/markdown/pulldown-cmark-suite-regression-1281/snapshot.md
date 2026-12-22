## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Paragraph[0,6]
    children[0]: Text[0,1] value=";"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[2,3] value="*"
    children[3]: Text[3,4] value="\n"
    children[4]: Text[4,5] value="%"
```

## prints {"mode":"beautify"}: code

```
;
*
%
```

## prints {"mode":"copy"}: code

```
;
*
%

```
