## tokenizes: tokens

```
enter:list-ordered[0,8] enter:list-item[0,8] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,7] enter:data[3,7] exit:data[3,7] exit:chunk-text[3,7] exit:list-item[0,8] exit:list-ordered[0,8] enter:code-fenced[8,23] enter:code-fenced-fence[8,12] enter:code-fenced-fence-sequence[8,11] exit:code-fenced-fence-sequence[8,11] exit:code-fenced-fence[8,12] enter:code-fenced-value[12,19] exit:code-fenced-value[12,19] enter:code-fenced-fence[19,23] enter:code-fenced-fence-sequence[19,22] exit:code-fenced-fence-sequence[19,22] exit:code-fenced-fence[19,23] exit:code-fenced[8,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: List[0,8] value=1 ordered
    children: ListItem[0,8]
      children: Paragraph[3,8]
        children: Text[3,7] value="abcd"
  children[1]: Code[8,23] value="if {\n}\n"
```

## prints {"mode":"beautify"}: code

````
1. abcd

```
if {
}
```
````

## prints {"mode":"copy"}: code

````
1. abcd
```
if {
}
```

````
