## tokenizes: tokens

```
import[0,6] {[7,8] comment[11,33|13,33|11,13]// name[36,39] }[40,41] name[42,44] name[45,47] name[48,52] string[53,58|54,57]="foo" end=59
```

## parses: tree

```
undefined
```

## parses: errors

```
error[42,44]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (4:2)
```
