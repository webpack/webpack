## tokenizes: tokens

```
enter:paragraph[0,32] enter:chunk-text[0,31] enter:data[0,31] exit:data[0,31] exit:chunk-text[0,31] exit:paragraph[0,32] end=32
```

## parses: tree

```
Root[0,32]
  children: Paragraph[0,32]
    children[0]: Text[0,9] value="moo | moo"
    children[1]: Text[9,10] value="\n"
    children[2]: Text[10,19] value="----|----"
    children[3]: Text[19,20] value="\n"
    children[4]: Text[20,29] value="moo | moo"
    children[5]: Text[29,30] value="\n"
    children[6]: Text[30,31] value="*"
```

## prints {"mode":"beautify"}: code

```
moo | moo
----|----
moo | moo
*
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| moo | moo |
| --- | --- |
| moo | moo |

* 
```

## prints {"mode":"copy"}: code

```
moo | moo
----|----
moo | moo
*

```
