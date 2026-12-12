## tokenizes: tokens

```
enter:paragraph[0,39] enter:chunk-text[0,38] enter:data[0,38] exit:data[0,38] exit:chunk-text[0,38] exit:paragraph[0,39] end=39
```

## parses: tree

```
Root[0,39]
  children: Paragraph[0,39]
    children: Text[0,38] value="I     should      stay      as-is   !!"
```

## prints {"mode":"beautify"}: code

```
I     should      stay      as-is   !!
```

## prints {"mode":"copy"}: code

```
I     should      stay      as-is   !!

```
