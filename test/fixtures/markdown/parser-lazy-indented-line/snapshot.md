## tokenizes: tokens

```
enter:block-quote[0,13] enter:block-quote-prefix[0,1] exit:block-quote-prefix[0,1] enter:chunk-text[1,4] enter:data[1,4] exit:data[1,4] exit:chunk-text[1,4] enter:chunk-text[5,12] enter:data[5,9] exit:data[5,9] enter:data[9,12] exit:data[9,12] exit:chunk-text[5,12] exit:block-quote[0,13] end=13
```

## parses: tree

````
Root[0,13]
  children: Blockquote[0,13]
    children: List[1,13]
      children: ListItem[1,13]
        children: Paragraph[3,13]
          children[0]: Text[3,4] value="!"
          children[1]: Text[4,5] value="\n"
          children[2]: Text[9,12] value="```"
````

## prints {"mode":"beautify"}: code

````
> * !
>       ```
````

## prints {"mode":"copy"}: code

````
>* !
    ```

````
