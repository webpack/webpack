## tokenizes: tokens

```
enter:paragraph[0,22] enter:chunk-text[0,21] enter:data[0,21] exit:data[0,21] exit:chunk-text[0,21] exit:paragraph[0,22] enter:atx-heading[22,25] enter:atx-heading-sequence[22,24] exit:atx-heading-sequence[22,24] exit:atx-heading[22,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,48] enter:chunk-text[26,47] enter:data[26,47] exit:data[26,47] exit:chunk-text[26,47] exit:paragraph[26,48] enter:atx-heading[48,50] enter:atx-heading-sequence[48,50] exit:atx-heading-sequence[48,50] exit:atx-heading[48,50] end=50
```

## parses: tree

```
Root[0,50]
  children[0]: Paragraph[0,22]
    children: Text[0,21] value="Newline after heading"
  children[1]: Heading[22,25] value=2
  children[2]: Paragraph[26,48]
    children: Text[26,47] value="No newline at the end"
  children[3]: Heading[48,50] value=2
```

## prints {"mode":"beautify"}: code

```
Newline after heading

## 

No newline at the end

## 
```

## prints {"mode":"copy"}: code

```
Newline after heading
##

No newline at the end
##
```
