## tokenizes: tokens

```
enter:code-fenced[0,17] enter:code-fenced-fence[0,11] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,10] exit:code-fenced-fence-info[3,10] exit:code-fenced-fence[0,11] enter:code-fenced-value[11,13] exit:code-fenced-value[11,13] enter:code-fenced-fence[13,17] enter:code-fenced-fence-sequence[13,16] exit:code-fenced-fence-sequence[13,16] exit:code-fenced-fence[13,17] exit:code-fenced[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Code[0,17] name="a\nb" value="x\n" lang[3,10]
```

## prints {"mode":"beautify"}: code

````
```a&#10;b
x
```
````

## prints {"mode":"copy"}: code

```
~~~a&#10;b
x
~~~

```
