## tokenizes: tokens

```
enter:code-fenced[0,16] enter:code-fenced-fence[0,10] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,9] exit:code-fenced-fence-info[3,9] exit:code-fenced-fence[0,10] enter:code-fenced-value[10,12] exit:code-fenced-value[10,12] enter:code-fenced-fence[12,16] enter:code-fenced-fence-sequence[12,15] exit:code-fenced-fence-sequence[12,15] exit:code-fenced-fence[12,16] exit:code-fenced[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Code[0,16] name="a\tb" value="x\n" lang[3,9]
```

## prints {"mode":"beautify"}: code

````
```a&#9;b
x
```
````

## prints {"mode":"copy"}: code

```
~~~a&#9;b
x
~~~

```
