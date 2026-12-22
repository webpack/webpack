## tokenizes: tokens

```
enter:list-unordered[0,227] enter:list-item[0,114] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,16] enter:data[2,16] exit:data[2,16] exit:chunk-text[2,16] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:chunk-text[20,41] enter:data[20,41] exit:data[20,41] exit:chunk-text[20,41] enter:chunk-text[44,65] enter:data[44,65] exit:data[44,65] exit:chunk-text[44,65] enter:chunk-text[68,89] enter:data[68,89] exit:data[68,89] exit:chunk-text[68,89] enter:chunk-text[92,113] enter:data[92,113] exit:data[92,113] exit:chunk-text[92,113] exit:list-item[0,114] enter:line-ending-blank[114,115] exit:line-ending-blank[114,115] enter:list-item[115,227] enter:list-item-prefix[115,116] enter:list-item-marker[115,116] exit:list-item-marker[115,116] exit:list-item-prefix[115,116] enter:chunk-text[117,147] enter:data[117,147] exit:data[117,147] exit:chunk-text[117,147] enter:line-ending-blank[148,149] exit:line-ending-blank[148,149] enter:chunk-text[151,168] enter:data[151,168] exit:data[151,168] exit:chunk-text[151,168] enter:chunk-text[171,188] enter:data[171,188] exit:data[171,188] exit:chunk-text[171,188] enter:chunk-text[191,207] enter:data[191,207] exit:data[191,207] exit:chunk-text[191,207] enter:chunk-text[210,226] enter:data[210,226] exit:data[210,226] exit:chunk-text[210,226] exit:list-item[115,227] exit:list-unordered[0,227] end=227
```

## parses: tree

```
Root[0,227]
  children: List[0,227] spread
    children[0]: ListItem[0,114] spread
      children[0]: Paragraph[2,17]
        children: Text[2,16] value="Table in list:"
      children[1]: Paragraph[20,114]
        children[0]: Text[20,41] value="| column1 | column2 |"
        children[1]: Text[41,42] value="\n"
        children[2]: Text[44,65] value="|---------|---------|"
        children[3]: Text[65,66] value="\n"
        children[4]: Text[68,89] value="| value1  | value2  |"
        children[5]: Text[89,90] value="\n"
        children[6]: Text[92,113] value="| value3  | value4  |"
    children[1]: ListItem[115,227] spread
      children[0]: Paragraph[117,148]
        children: Text[117,147] value="No leading pipe table in list:"
      children[1]: Paragraph[151,227]
        children[0]: Text[151,168] value="column1 | column2"
        children[1]: Text[168,169] value="\n"
        children[2]: Text[171,188] value="--------|--------"
        children[3]: Text[188,189] value="\n"
        children[4]: Text[191,207] value="value1  | value2"
        children[5]: Text[207,208] value="\n"
        children[6]: Text[210,226] value="value3  | value4"
```

## prints {"mode":"beautify"}: code

```
* Table in list:
  
  | column1 | column2 |
  |---------|---------|
  | value1  | value2  |
  | value3  | value4  |

* No leading pipe table in list:
  
  column1 | column2
  --------|--------
  value1  | value2
  value3  | value4
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
* Table in list:
  
  | column1 | column2 |
  | --- | --- |
  | value1 | value2 |
  | value3 | value4 |

* No leading pipe table in list:
  
  | column1 | column2 |
  | --- | --- |
  | value1 | value2 |
  | value3 | value4 |
```

## prints {"mode":"copy"}: code

```
* Table in list:

  | column1 | column2 |
  |---------|---------|
  | value1  | value2  |
  | value3  | value4  |

* No leading pipe table in list:

  column1 | column2
  --------|--------
  value1  | value2
  value3  | value4

```
