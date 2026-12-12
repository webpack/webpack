## tokenizes: tokens

```
import[0,6] string[7,9|8,8]="" end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ImportDeclaration[0,9]
    source: Literal[7,9] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
import "";
```

## prints {"mode":"minify"}: code

```
import"";
```

## prints {"mode":"copy"}: code

```
import ""
```
