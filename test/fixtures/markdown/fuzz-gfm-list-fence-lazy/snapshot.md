## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:list-unordered[4,22] enter:list-item[4,10] enter:list-item-prefix[4,5] enter:list-item-marker[4,5] exit:list-item-marker[4,5] exit:list-item-prefix[4,5] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] exit:list-item[4,10] enter:list-item[10,22] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] enter:chunk-text[18,21] enter:data[18,21] exit:data[18,21] exit:chunk-text[18,21] exit:list-item[10,22] exit:list-unordered[4,22] enter:paragraph[22,36] enter:chunk-text[22,35] enter:data[22,35] exit:data[22,35] exit:chunk-text[22,35] exit:paragraph[22,36] enter:code-fenced[36,42] enter:code-fenced-fence[36,42] enter:code-fenced-fence-sequence[38,41] exit:code-fenced-fence-sequence[38,41] exit:code-fenced-fence[36,42] exit:code-fenced[36,42] error[36,42]:unclosed-code-fence end=42
```

## parses: tree

```
Root[0,42]
  children[0]: Paragraph[0,4]
    children: Text[0,3] value="Foo"
  children[1]: List[4,22]
    children[0]: ListItem[4,10]
      children: Paragraph[6,10]
        children: Text[6,9] value="bar"
    children[1]: ListItem[10,22]
      children[0]: Paragraph[12,16]
        children: Text[12,15] value="baz"
      children[1]: Code[18,22]
  children[2]: Paragraph[22,36]
    children[0]: Text[22,25] value="aaa"
    children[1]: Text[25,26] value="\n"
    children[2]: Text[28,31] value="aaa"
    children[3]: Text[31,32] value="\n"
    children[4]: Text[32,35] value="aaa"
  children[3]: Code[36,42]
```

## prints {"mode":"beautify"}: code

````
Foo

- bar
- baz
  ```
  ```

aaa
aaa
aaa

```
```
````

## prints {"mode":"copy"}: code

````
Foo
- bar
- baz
  ```
aaa
  aaa
aaa
  ```

````
