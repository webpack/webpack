## tokenizes: tokens

```
enter:code-fenced[0,35] enter:code-fenced-fence[0,7] enter:code-fenced-fence-sequence[3,6] exit:code-fenced-fence-sequence[3,6] exit:code-fenced-fence[0,7] enter:code-fenced-value[7,28] exit:code-fenced-value[7,28] enter:code-fenced-fence[28,35] enter:code-fenced-fence-sequence[31,34] exit:code-fenced-fence-sequence[31,34] exit:code-fenced-fence[28,35] exit:code-fenced[0,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,40] enter:chunk-text[36,39] enter:data[36,39] exit:data[36,39] exit:chunk-text[36,39] exit:paragraph[36,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:code-fenced[41,63] enter:code-fenced-fence[41,47] enter:code-fenced-fence-sequence[43,46] exit:code-fenced-fence-sequence[43,46] exit:code-fenced-fence[41,47] enter:code-fenced-value[47,57] exit:code-fenced-value[47,57] enter:code-fenced-fence[57,63] enter:code-fenced-fence-sequence[59,62] exit:code-fenced-fence-sequence[59,62] exit:code-fenced-fence[57,63] exit:code-fenced[41,63] end=63
```

## parses: tree

```
Root[0,63]
  children[0]: Code[0,35] value="aaa\n aaa\naaa\n"
  children[1]: Paragraph[36,40]
    children: Text[36,39] value="sep"
  children[2]: Code[41,63] value="    aaa\n"
```

## prints {"mode":"beautify"}: code

````
```
aaa
 aaa
aaa
```

sep

```
    aaa
```
````

## prints {"mode":"copy"}: code

````
   ```
   aaa
    aaa
  aaa
   ```

sep

  ```
      aaa
  ```

````
