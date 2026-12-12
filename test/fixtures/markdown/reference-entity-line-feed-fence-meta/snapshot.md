## tokenizes: tokens

```
enter:code-fenced[0,22] enter:code-fenced-fence[0,16] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,15] exit:code-fenced-fence-info[3,15] exit:code-fenced-fence[0,16] enter:code-fenced-value[16,18] exit:code-fenced-value[16,18] enter:code-fenced-fence[18,22] enter:code-fenced-fence-sequence[18,21] exit:code-fenced-fence-sequence[18,21] exit:code-fenced-fence[18,22] exit:code-fenced[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children: Code[0,22] name="lang" value="x\n" lang[3,7] meta[8,15]
```

## prints {"mode":"beautify"}: code

````
```lang a&#10;b
x
```
````

## prints {"mode":"copy"}: code

```
~~~lang a&#10;b
x
~~~

```
