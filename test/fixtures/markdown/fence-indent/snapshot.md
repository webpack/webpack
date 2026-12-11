## tokenizes: tokens

```
enter:code-fenced[0,19] enter:code-fenced-fence[0,7] enter:code-fenced-fence-sequence[3,6] exit:code-fenced-fence-sequence[3,6] exit:code-fenced-fence[0,7] enter:code-fenced-value[7,12] exit:code-fenced-value[7,12] enter:code-fenced-fence[12,19] enter:code-fenced-fence-sequence[15,18] exit:code-fenced-fence-sequence[15,18] exit:code-fenced-fence[12,19] exit:code-fenced[0,19] end=19
```

## parses: tree

```
Root[0,19]
  children: Code[0,19] value="a\n"
```

## prints {"mode":"beautify"}: code

````
```
a
```
````

## prints {"mode":"copy"}: code

````
   ```
   a
   ```

````
