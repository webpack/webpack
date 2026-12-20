## tokenizes: tokens

```
enter:code-fenced[0,13] enter:code-fenced-fence[0,4] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] exit:code-fenced-fence[0,4] enter:code-fenced-value[4,9] exit:code-fenced-value[4,9] enter:code-fenced-fence[9,13] enter:code-fenced-fence-sequence[9,12] exit:code-fenced-fence-sequence[9,12] exit:code-fenced-fence[9,13] exit:code-fenced[0,13] enter:list-unordered[13,22] enter:list-item[13,22] enter:list-item-prefix[13,14] enter:list-item-marker[13,14] exit:list-item-marker[13,14] exit:list-item-prefix[13,14] enter:chunk-text[15,21] enter:data[15,21] exit:data[15,21] exit:chunk-text[15,21] exit:list-item[13,22] exit:list-unordered[13,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: Code[0,13] value="code\n"
  children[1]: List[13,22]
    children: ListItem[13,22]
      children: List[15,22] value=2 ordered
        children: ListItem[15,22]
          children: Paragraph[18,22]
            children: Text[18,21] value="foo"
```

## prints {"mode":"beautify"}: code

````
```
code
```

- 2. foo
````

## prints {"mode":"copy"}: code

````
```
code
```
- 2. foo

````
