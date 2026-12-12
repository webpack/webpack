## tokenizes: tokens

```
enter:code-fenced[0,65] enter:code-fenced-fence[0,7] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,6] exit:code-fenced-fence-info[3,6] exit:code-fenced-fence[0,7] enter:code-fenced-value[7,61] exit:code-fenced-value[7,61] enter:code-fenced-fence[61,65] enter:code-fenced-fence-sequence[61,64] exit:code-fenced-fence-sequence[61,64] exit:code-fenced-fence[61,65] exit:code-fenced[0,65] end=65
```

## parses: tree

```
Root[0,65]
  children: Code[0,65] name="lwc" value="<test-this>\n    Awesome</test-this></this-is-invalid>\n" lang[3,6]
```

## prints {"mode":"beautify"}: code

````
```lwc
<test-this>
    Awesome</test-this></this-is-invalid>
```
````

## prints {"mode":"copy"}: code

````
```lwc
<test-this>
    Awesome</test-this></this-is-invalid>
```

````
