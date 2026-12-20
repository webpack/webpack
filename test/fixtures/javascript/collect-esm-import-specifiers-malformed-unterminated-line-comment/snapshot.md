## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="./a" ;[12,13] comment[14,18|16,18|14,16]// end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ImportDeclaration[0,13]
    source: Literal[7,12] value="./a" raw="\"./a\""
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
import "./a"; // c
```
