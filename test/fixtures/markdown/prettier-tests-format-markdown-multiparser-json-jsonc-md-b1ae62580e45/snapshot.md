## tokenizes: tokens

```
enter:code-fenced[0,55] enter:code-fenced-fence[0,9] enter:code-fenced-fence-sequence[0,3] exit:code-fenced-fence-sequence[0,3] enter:code-fenced-fence-info[3,8] exit:code-fenced-fence-info[3,8] exit:code-fenced-fence[0,9] enter:code-fenced-value[9,51] exit:code-fenced-value[9,51] enter:code-fenced-fence[51,55] enter:code-fenced-fence-sequence[51,54] exit:code-fenced-fence-sequence[51,54] exit:code-fenced-fence[51,55] exit:code-fenced[0,55] end=55
```

## parses: tree

```
Root[0,55]
  children: Code[0,55] name="jsonc" value="   // comment\n{\n     \"foo\"   :    \"bar\"\n}\n" lang[3,8]
```

## prints {"mode":"beautify"}: code

````
```jsonc
   // comment
{
     "foo"   :    "bar"
}
```
````

## prints {"mode":"copy"}: code

````
```jsonc
   // comment
{
     "foo"   :    "bar"
}
```

````
