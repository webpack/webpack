## tokenizes: tokens

```
import[0,6] string[7,15|8,14]="jquery" end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ImportDeclaration[0,15]
    source: Literal[7,15] value="jquery" raw="\"jquery\""
```

## prints {"mode":"beautify"}: code

```
import "jquery";
```

## prints {"mode":"minify"}: code

```
import"jquery";
```

## prints {"mode":"copy"}: code

```
import "jquery"
```
