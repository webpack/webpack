## tokenizes: tokens

```
enter:paragraph[0,216] enter:chunk-text[0,215] enter:link[0,97] enter:label-link[0,4] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,3] enter:chunk-text[1,3] enter:data[1,3] exit:data[1,3] exit:chunk-text[1,3] exit:label-text[1,3] enter:label-marker[3,4] exit:label-marker[3,4] exit:label-link[0,4] enter:resource[4,97] enter:resource-destination[5,96] exit:resource-destination[5,96] exit:resource[4,97] exit:link[0,97] enter:data[97,98] exit:data[97,98] enter:data[98,215] exit:data[98,215] exit:chunk-text[0,215] exit:paragraph[0,216] end=216
```

## parses: tree

```
Root[0,216]
  children: Paragraph[0,216]
    children[0]: Link[0,97] url[5,96]
      children: Text[1,3] value="30"
    children[1]: Text[97,98] value="\n"
    children[2]: Text[98,215] value="[40](https://rust.org/something%3A((((((((((((((((((((((((((((((((((((((((())))))))))))))))))))))))))))))))))))))))))"
```

## prints {"mode":"beautify"}: code

```
[30](<https://rust.org/something%3A((((((((((((((((((((((((((((((()))))))))))))))))))))))))))))))>)
[40](https://rust.org/something%3A((((((((((((((((((((((((((((((((((((((((())))))))))))))))))))))))))))))))))))))))))
```

## prints {"mode":"copy"}: code

```
[30](https://rust.org/something%3A((((((((((((((((((((((((((((((())))))))))))))))))))))))))))))))
[40](https://rust.org/something%3A((((((((((((((((((((((((((((((((((((((((())))))))))))))))))))))))))))))))))))))))))

```
