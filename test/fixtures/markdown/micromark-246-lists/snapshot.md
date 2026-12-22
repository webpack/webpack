## tokenizes: tokens

```
length 4381, sha256 fe8fbd110bb31597
enter:list-unordered[0,80] enter:list-item[0,10] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exi
…
-prefix[76,77] enter:chunk-text[78,79] enter:data[78,79] exit:data[78,79] exit:chunk-text[78,79] exit:list-item[76,80] exit:list-unordered[76,80] exit:list-item[70,80] exit:list-unordered[0,80] end=80
```

## parses: tree

```
length 2063, sha256 23bb86570b208bb1
Root[0,80]
  children: List[0,80]
    children[0]: ListItem[0,10]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: List[6,10]
        children: ListItem[6,10]
…
ragraph[72,74]
        children: Text[72,73] value="a"
      children[1]: List[76,80]
        children: ListItem[76,80]
          children: Paragraph[78,80]
            children: Text[78,79] value="b"
```

## prints {"mode":"beautify"}: code

```
- a
  - b
- a
  - b
- a
  - b
- a
  - b
- a
  - b
- a
  - b
- a
  - b
- a
  - b
```

## prints {"mode":"copy"}: code

```
- a
  - b
- a
  - b
- a
  - b
- a
  - b
- a
  - b
- a
  - b
- a
  - b
- a
  - b

```
