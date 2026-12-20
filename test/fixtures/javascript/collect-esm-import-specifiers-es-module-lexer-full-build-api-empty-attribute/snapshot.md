## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="pkg" with[13,17] {[18,19] }[19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ImportDeclaration[0,21]
    source: Literal[7,12] value="pkg" raw="'pkg'"
```

## prints {"mode":"beautify"}: code

```
import "pkg";
```

## prints {"mode":"minify"}: code

```
import"pkg";
```

## prints {"mode":"copy"}: code

```
import 'pkg' with {};
```
