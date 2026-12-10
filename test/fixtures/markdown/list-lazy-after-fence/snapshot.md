## tokenizes: tokens

```
enter:list-unordered[0,6] enter:list-item[0,6] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:list-item[0,6] exit:list-unordered[0,6] enter:paragraph[6,14] enter:chunk-text[6,13] enter:data[6,13] exit:data[6,13] exit:chunk-text[6,13] exit:paragraph[6,14] enter:code-fenced[14,18] enter:code-fenced-fence[14,18] enter:code-fenced-fence-sequence[14,17] exit:code-fenced-fence-sequence[14,17] exit:code-fenced-fence[14,18] exit:code-fenced[14,18] error[14,18]:unclosed-code-fence end=18
```

## parses: tree

```
Root[0,18]
  children[0]: List[0,6]
    children: ListItem[0,6]
      children: Code[2,6]
  children[1]: Paragraph[6,14]
    children: Text[6,13] value="outside"
  children[2]: Code[14,18]
```

## prints {"mode":"minify"}: code

````
- ```
  ```

outside

```
```
````

## prints {"mode":"beautify"}: code

````
- ```
  ```

outside

```
```
````
