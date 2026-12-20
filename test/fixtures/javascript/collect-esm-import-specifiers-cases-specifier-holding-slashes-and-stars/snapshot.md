## tokenizes: tokens

```
import[0,6] string[7,18|8,17]="./a/*b*/c" ;[18,19] import[20,26] string[27,35|28,34]="./d//e" ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: ImportDeclaration[0,19]
    source: Literal[7,18] value="./a/*b*/c" raw="\"./a/*b*/c\""
  body[1]: ImportDeclaration[20,36]
    source: Literal[27,35] value="./d//e" raw="\"./d//e\""
```

## prints {"mode":"beautify"}: code

```
import "./a/*b*/c";
import "./d//e";
```

## prints {"mode":"minify"}: code

```
import"./a/*b*/c";import"./d//e";
```

## prints {"mode":"copy"}: code

```
import "./a/*b*/c"; import "./d//e";
```
