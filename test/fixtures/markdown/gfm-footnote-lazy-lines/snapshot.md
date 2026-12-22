## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,1] exit:data[0,1] enter:data[1,5] exit:data[1,5] enter:data[5,9] exit:data[5,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,37] enter:chunk-text[11,36] enter:data[11,21] exit:data[11,21] enter:data[21,27] exit:data[21,27] enter:data[27,30] exit:data[27,30] enter:data[30,36] exit:data[30,36] exit:chunk-text[11,36] exit:paragraph[11,37] enter:line-ending-blank[37,38] exit:line-ending-blank[37,38] enter:code-indented[38,52] exit:code-indented[38,52] end=52
```

## parses: tree

````
Root[0,52]
  children[0]: Paragraph[0,10]
    children: Text[0,9] value="a[^1][^2]"
  children[1]: Definition[11,19] name="^1" value="^1" url[17,18]
  children[2]: Paragraph[19,37]
    children[0]: Text[19,20] value="c"
    children[1]: Text[20,21] value="\n"
    children[2]: Text[21,27] value="[^2]: "
    children[3]: Text[27,30] value="```"
    children[4]: Text[30,31] value="\n"
    children[5]: Text[35,36] value="d"
  children[3]: Code[38,52] value="e\n```\n" indented
````

## prints {"mode":"beautify"}: code

````
a[^1][^2]

[^1]: b

c
[^2]: ```
d

    e
    ```
````

## prints {"mode":"beautify","dialect":"gfm"}: code

````
a[^1][^2]

[^1]: b
    c

[^2]: ```
    d

    e
    ```
````

## prints {"mode":"copy"}: code

````
a[^1][^2]

[^1]: b
c
[^2]: ```
    d

    e
    ```

````
