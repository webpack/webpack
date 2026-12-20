## tokenizes: tokens

```
comment[0,59|2,59|0,2]// comment[60,143|62,143|60,62]// end=144
```

## parses: tree

```
Program[0,144] sourceType="module"
```

## prints {"mode":"copy"}: code

```
// we don't need any source code for this error to trigger,
// it should trigger just because both old and new decorator plugins exist together

```
