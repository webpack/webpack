## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:link[0,15] enter:label-link[0,6] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,5] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] exit:label-text[1,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[0,6] enter:resource[6,15] enter:resource-destination[7,14] exit:resource-destination[7,14] exit:resource[6,15] exit:link[0,15] enter:data[15,19] exit:data[15,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:list-unordered[20,38] enter:list-item[20,26] enter:list-item-prefix[20,21] enter:list-item-marker[20,21] exit:list-item-marker[20,21] exit:list-item-prefix[20,21] enter:chunk-text[22,25] enter:data[22,25] exit:data[22,25] exit:chunk-text[22,25] exit:list-item[20,26] enter:list-item[26,38] enter:list-item-prefix[26,27] enter:list-item-marker[26,27] exit:list-item-marker[26,27] exit:list-item-prefix[26,27] enter:chunk-text[28,31] enter:data[28,31] exit:data[28,31] exit:chunk-text[28,31] enter:chunk-text[34,37] enter:data[34,37] exit:data[34,37] exit:chunk-text[34,37] exit:list-item[26,38] exit:list-unordered[20,38] enter:paragraph[38,52] enter:chunk-text[38,51] enter:data[38,51] exit:data[38,51] exit:chunk-text[38,51] exit:paragraph[38,52] enter:code-fenced[52,58] enter:code-fenced-fence[52,58] enter:code-fenced-fence-sequence[54,57] exit:code-fenced-fence-sequence[54,57] exit:code-fenced-fence[52,58] exit:code-fenced[52,58] error[52,58]:unclosed-code-fence end=58
```

## parses: tree

```
Root[0,58]
  children[0]: Paragraph[0,20]
    children[0]: Link[0,15] url[7,14]
      children: Text[1,5] value="link"
    children[1]: Text[15,16] value="\n"
    children[2]: Text[16,19] value="Foo"
  children[1]: List[20,38]
    children[0]: ListItem[20,26]
      children: Paragraph[22,26]
        children: Text[22,25] value="bar"
    children[1]: ListItem[26,38]
      children[0]: Paragraph[28,32]
        children: Text[28,31] value="baz"
      children[1]: Code[34,38]
  children[2]: Paragraph[38,52]
    children[0]: Text[38,41] value="aaa"
    children[1]: Text[41,42] value="\n"
    children[2]: Text[44,47] value="aaa"
    children[3]: Text[47,48] value="\n"
    children[4]: Text[48,51] value="aaa"
  children[3]: Code[52,58]
```

## prints {"mode":"beautify"}: code

````
[link](<(foo)>)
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
[link](\(foo\))
Foo
- bar
- baz
  ```
aaa
  aaa
aaa
  ```

````
