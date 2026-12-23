## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,18] exit:data[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:list-ordered[20,89] enter:list-item[20,89] enter:list-item-prefix[20,22] enter:list-item-value[20,21] exit:list-item-value[20,21] enter:list-item-marker[21,22] exit:list-item-marker[21,22] exit:list-item-prefix[20,22] enter:chunk-text[23,46] enter:data[23,46] exit:data[23,46] exit:chunk-text[23,46] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:chunk-text[48,52] enter:data[48,52] exit:data[48,52] exit:chunk-text[48,52] enter:chunk-text[53,66] enter:data[53,66] exit:data[53,66] exit:chunk-text[53,66] enter:chunk-text[67,84] enter:data[67,84] exit:data[67,84] exit:chunk-text[67,84] enter:chunk-text[85,89] enter:data[85,89] exit:data[85,89] exit:chunk-text[85,89] exit:list-item[20,89] exit:list-ordered[20,89] end=89
```

## parses: tree

```
Root[0,89]
  children[0]: Paragraph[0,19]
    children: Text[0,18] value="This is some text."
  children[1]: List[20,89] value=1 ordered
    children: ListItem[20,89] spread
      children[0]: Paragraph[23,47]
        children: Text[23,46] value="This is a list element."
      children[1]: Code[48,89] value="const x = 5;\nconst y = x + 5;\n"
```

## prints {"mode":"beautify"}: code

````
This is some text.

1. This is a list element.
   
   ```
   const x = 5;
   const y = x + 5;
   ```
````

## prints {"mode":"copy"}: code

````
This is some text.

1. This is a list element.

	```
	const x = 5;
	const y = x + 5;
	```
````
