## tokenizes: tokens

```
enter:paragraph[0,40] enter:chunk-text[0,40] enter:data[0,5] exit:data[0,5] enter:data[5,10] exit:data[5,10] enter:data[10,15] exit:data[10,15] enter:data[15,20] exit:data[15,20] enter:data[20,25] exit:data[20,25] enter:data[25,30] exit:data[25,30] enter:data[30,35] exit:data[30,35] enter:data[35,40] exit:data[35,40] exit:chunk-text[0,40] exit:paragraph[0,40] end=40
```

## parses: tree

```
Root[0,40]
  children: Paragraph[0,40]
    children: Text[0,40] value="[ (]([ (]([ (]([ (]([ (]([ (]([ (]([ (]("
```

## prints {"mode":"beautify"}: code

```
[ (]([ (]([ (]([ (]([ (]([ (]([ (]([ (](
```
