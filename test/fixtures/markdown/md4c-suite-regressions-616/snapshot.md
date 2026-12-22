## tokenizes: tokens

```
enter:list-unordered[0,2] enter:list-item[0,2] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] exit:list-item[0,2] exit:list-unordered[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:code-indented[3,11] exit:code-indented[3,11] end=11
```

## parses: tree

```
Root[0,11]
  children[0]: List[0,2]
    children: ListItem[0,2]
  children[1]: Code[3,11] value="foo\n" indented
```

## prints {"mode":"beautify"}: code

````
- 

```
foo
```
````

## prints {"mode":"copy"}: code

```
-

    foo

```
