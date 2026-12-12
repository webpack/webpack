## tokenizes: tokens

```
comment[0,33|2,33|0,2]#! comment[35,92|37,92|35,37]// comment[94,148|96,148|94,96]// end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
```

## prints {"mode":"beautify"}: code

```
#!/there/is-space-here->         

```

## prints {"mode":"copy"}: code

```
#!/there/is-space-here->         

// Do not trim trailing whitespace from this source file!

// There is some space here ->                        

```
