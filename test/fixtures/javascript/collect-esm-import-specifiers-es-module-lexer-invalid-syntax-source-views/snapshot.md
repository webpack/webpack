## tokenizes: tokens

```
import[0,6] string[7,14|8,13]="small" end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ImportDeclaration[0,14]
    source: Literal[7,14] value="small" raw="'small'"
```

## prints {"mode":"beautify"}: code

```
import "small";
```

## prints {"mode":"minify"}: code

```
import"small";
```

## prints {"mode":"copy"}: code

```
import 'small'
```
