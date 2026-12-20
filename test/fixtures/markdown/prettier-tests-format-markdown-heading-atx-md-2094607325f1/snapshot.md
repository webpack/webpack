## tokenizes: tokens

```
enter:atx-heading[0,5] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,4] enter:chunk-text[2,4] enter:data[2,4] exit:data[2,4] exit:chunk-text[2,4] exit:atx-heading-text[2,4] exit:atx-heading[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:atx-heading[6,12] enter:atx-heading-sequence[6,8] exit:atx-heading-sequence[6,8] enter:atx-heading-text[9,11] enter:chunk-text[9,11] enter:data[9,11] exit:data[9,11] exit:chunk-text[9,11] exit:atx-heading-text[9,11] exit:atx-heading[6,12] end=12
```

## parses: tree

```
Root[0,12]
  children[0]: Heading[0,5] value=1
    children: Text[2,4] value="h1"
  children[1]: Heading[6,12] value=2
    children: Text[9,11] value="h2"
```

## prints {"mode":"beautify"}: code

```
# h1

## h2
```

## prints {"mode":"copy"}: code

```
# h1

## h2

```
