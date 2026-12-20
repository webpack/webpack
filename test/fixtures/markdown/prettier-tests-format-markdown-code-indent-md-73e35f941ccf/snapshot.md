## tokenizes: tokens

```
enter:code-indented[0,120] exit:code-indented[0,120] enter:line-ending-blank[120,121] exit:line-ending-blank[120,121] enter:list-unordered[121,233] enter:list-item[121,233] enter:list-item-prefix[121,122] enter:list-item-marker[121,122] exit:list-item-marker[121,122] exit:list-item-prefix[121,122] enter:chunk-text[123,126] enter:data[123,126] exit:data[123,126] exit:chunk-text[123,126] enter:chunk-text[129,146] enter:data[129,146] exit:data[129,146] exit:chunk-text[129,146] enter:chunk-text[149,166] enter:data[149,166] exit:data[149,166] exit:chunk-text[149,166] enter:chunk-text[169,186] enter:data[169,186] exit:data[169,186] exit:chunk-text[169,186] enter:chunk-text[189,206] enter:data[189,206] exit:data[189,206] exit:chunk-text[189,206] enter:chunk-text[209,226] enter:data[209,226] exit:data[209,226] exit:chunk-text[209,226] enter:chunk-text[229,232] enter:data[229,232] exit:data[229,232] exit:chunk-text[229,232] exit:list-item[121,233] exit:list-unordered[121,233] enter:line-ending-blank[233,234] exit:line-ending-blank[233,234] enter:html-flow[234,266] exit:html-flow[234,266] enter:line-ending-blank[266,267] exit:line-ending-blank[266,267] enter:list-ordered[267,351] enter:list-item[267,313] enter:list-item-prefix[267,269] enter:list-item-value[267,268] exit:list-item-value[267,268] enter:list-item-marker[268,269] exit:list-item-marker[268,269] exit:list-item-prefix[267,269] enter:chunk-text[270,300] enter:data[270,300] exit:data[270,300] exit:chunk-text[270,300] enter:line-ending-blank[301,302] exit:line-ending-blank[301,302] enter:chunk-text[305,312] enter:data[305,312] exit:data[305,312] exit:chunk-text[305,312] exit:list-item[267,313] enter:line-ending-blank[313,314] exit:line-ending-blank[313,314] enter:list-item[314,351] enter:list-item-prefix[314,316] enter:list-item-value[314,315] exit:list-item-value[314,315] enter:list-item-marker[315,316] exit:list-item-marker[315,316] exit:list-item-prefix[314,316] enter:chunk-text[317,335] enter:data[317,335] exit:data[317,335] exit:chunk-text[317,335] enter:line-ending-blank[336,337] exit:line-ending-blank[336,337] enter:chunk-text[340,350] enter:data[340,350] exit:data[340,350] exit:chunk-text[340,350] exit:list-item[314,351] exit:list-ordered[267,351] end=351
```

## parses: tree

```
Root[0,351]
  children[0]: Code[0,120] value="Indented Code Block\nIndented Code Block\nIndented Code Block\nIndented Code Block\nIndented Code Block\n" indented
  children[1]: List[121,233]
    children: ListItem[121,233]
      children: Code[123,233] value="Fenced Code Block\nFenced Code Block\nFenced Code Block\nFenced Code Block\nFenced Code Block\n"
  children[2]: Html[234,266] value="<!-- prettier/prettier#3459 -->\n"
  children[3]: List[267,351] value=1 ordered spread
    children[0]: ListItem[267,313] spread
      children[0]: Paragraph[270,301]
        children: Text[270,300] value="Change to your home directory:"
      children[1]: Code[305,313] value=" cd\n" indented
    children[1]: ListItem[314,351] spread
      children[0]: Paragraph[317,336]
        children: Text[317,335] value="List the contents:"
      children[1]: Code[340,351] value=" ls -l\n" indented
```

## prints {"mode":"beautify"}: code

````
    Indented Code Block
    Indented Code Block
    Indented Code Block
    Indented Code Block
    Indented Code Block

- ```
  Fenced Code Block
  Fenced Code Block
  Fenced Code Block
  Fenced Code Block
  Fenced Code Block
  ```

<!-- prettier/prettier#3459 -->

1. Change to your home directory:
   
        cd

2. List the contents:
   
        ls -l

````

## prints {"mode":"copy"}: code

````
    Indented Code Block
    Indented Code Block
    Indented Code Block
    Indented Code Block
    Indented Code Block

- ```
  Fenced Code Block
  Fenced Code Block
  Fenced Code Block
  Fenced Code Block
  Fenced Code Block
  ```

<!-- prettier/prettier#3459 -->

1. Change to your home directory:

        cd

2. List the contents:

        ls -l

````
