## tokenizes: tokens

```
enter:list-ordered[0,12] enter:list-item[0,9] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,8] enter:data[3,8] exit:data[3,8] exit:chunk-text[3,8] exit:list-item[0,9] enter:list-item[9,12] enter:list-item-prefix[9,11] enter:list-item-value[9,10] exit:list-item-value[9,10] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[9,11] exit:list-item[9,12] exit:list-ordered[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:code-fenced[13,23] enter:code-fenced-fence[13,17] enter:code-fenced-fence-sequence[13,16] exit:code-fenced-fence-sequence[13,16] exit:code-fenced-fence[13,17] enter:code-fenced-value[17,19] exit:code-fenced-value[17,19] enter:code-fenced-fence[19,23] enter:code-fenced-fence-sequence[19,22] exit:code-fenced-fence-sequence[19,22] exit:code-fenced-fence[19,23] exit:code-fenced[13,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: List[0,12] value=0 ordered
    children[0]: ListItem[0,9]
      children: Code[3,9] value="a\r" indented
    children[1]: ListItem[9,12]
  children[1]: Code[13,23] value="a\r"
```

## prints {"mode":"beautify"}: code

````
0.     a
1. 

```
a\r```
````

## prints {"mode":"copy"}: code

```
0.     a\r0.\r\r~~~\ra\r~~~\r
```
