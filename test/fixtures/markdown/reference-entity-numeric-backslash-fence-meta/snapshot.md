## tokenizes: tokens

```
enter:code-fenced[0,23] enter:code-fenced-fence[0,17] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,16] exit:code-fenced-fence-info[3,16] exit:code-fenced-fence[0,17] enter:code-fenced-value[17,19] exit:code-fenced-value[17,19] enter:code-fenced-fence[19,23] enter:code-fenced-fence-sequence[19,22] exit:code-fenced-fence-sequence[19,22] exit:code-fenced-fence[19,23] exit:code-fenced[0,23] end=23
```

## parses: tree

```
Root[0,23]
  children: Code[0,23] name="lang" value="x\n" lang[3,7] meta[8,16]
```

## prints {"mode":"beautify"}: code

````
```lang a\\*b
x
```
````

## prints {"mode":"copy"}: code

```
~~~lang a&#92;*b
x
~~~

```
