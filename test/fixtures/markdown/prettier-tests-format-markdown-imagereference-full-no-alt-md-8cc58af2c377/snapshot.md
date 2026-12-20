## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,1] exit:data[0,1] enter:data[1,3] exit:data[1,3] enter:data[3,10] exit:data[3,10] exit:chunk-text[0,10] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children: Text[0,10] value="![][world]"
```

## prints {"mode":"beautify"}: code

```
![][world]
```

## prints {"mode":"copy"}: code

```
![][world]

```
