## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! comment[20,34|22,32|20,22]/* end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node

```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
/** @format */

```
