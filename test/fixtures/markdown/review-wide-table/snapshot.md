## tokenizes: tokens

```
enter:paragraph[0,256] enter:chunk-text[0,255] enter:data[0,255] exit:data[0,255] exit:chunk-text[0,255] exit:paragraph[0,256] end=256
```

## parses: tree

```
length 414, sha256 a3681958e6e5f599
Root[0,256]
  children: Paragraph[0,256]
    children[0]: Text[0,127] value="a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a
…
dren[1]: Text[127,128] value="\n"
    children[2]: Text[128,255] value="-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-"
```

## prints {"mode":"beautify"}: code

```
a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a
-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-
```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
length 5092, sha256 77e04bcfec230dff
Root[0,256]
  children: Table[0,256] value=",,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,"
    children: TableRow[0,128]
      children[0]: TableCell[0,1]
        children: Text[0,1]
…
     children: Text[122,123] value="a"
      children[62]: TableCell[124,125]
        children: Text[124,125] value="a"
      children[63]: TableCell[126,127]
        children: Text[126,127] value="a"
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
length 643, sha256 1454b03815368221
| a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a | a 
…
 | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
```

## prints {"mode":"copy"}: code

```
a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a|a
-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-|-

```
