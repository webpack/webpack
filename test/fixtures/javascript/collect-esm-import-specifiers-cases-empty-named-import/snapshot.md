## tokenizes: tokens

```
import[0,6] {[7,8] }[8,9] name[10,14] string[15,20|16,19]="./a" ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ImportDeclaration[0,21]
    source: Literal[15,20] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
import "./a";
```

## prints {"mode":"minify"}: code

```
import"./a";
```

## prints {"mode":"copy"}: code

```
import {} from "./a";
```
