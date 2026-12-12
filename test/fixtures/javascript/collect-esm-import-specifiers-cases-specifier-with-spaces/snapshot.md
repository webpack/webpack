## tokenizes: tokens

```
import[0,6] string[7,14|8,13]="./a b" ;[14,15] import[16,22] string[23,28|24,27]="./c" ;[28,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ImportDeclaration[0,15]
    source: Literal[7,14] value="./a b" raw="\"./a b\""
  body[1]: ImportDeclaration[16,29]
    source: Literal[23,28] value="./c" raw="\"./c\""
```

## prints {"mode":"beautify"}: code

```
import "./a b";
import "./c";
```

## prints {"mode":"minify"}: code

```
import"./a b";import"./c";
```

## prints {"mode":"copy"}: code

```
import "./a b"; import "./c";
```
