## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:atx-heading[7,11] enter:atx-heading-sequence[7,8] exit:atx-heading-sequence[7,8] enter:atx-heading-text[9,10] enter:chunk-text[9,10] enter:data[9,10] exit:data[9,10] exit:chunk-text[9,10] exit:atx-heading-text[9,10] exit:atx-heading[7,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:thematic-break[13,17] exit:thematic-break[13,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,23] enter:chunk-text[19,22] enter:data[19,22] exit:data[19,22] exit:chunk-text[19,22] exit:paragraph[19,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Paragraph[0,5]
    children: Text[0,4] value="para"
  children[1]: Heading[7,11] value=1
    children: Text[9,10] value="H"
  children[2]: ThematicBreak[13,17]
  children[3]: Paragraph[19,23]
    children: Text[19,22] value="end"
```

## prints {"mode":"beautify"}: code

```
para

# H

***

end
```

## prints {"mode":"copy"}: code

```
para


# H


---


end

```
