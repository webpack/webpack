## tokenizes: tokens

```
export[0,6] name[7,10] name[11,15] =[16,17] num[18,19] ;[19,20] import[21,27] string[28,33|29,32]="./a" ;[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: ExportNamedDeclaration[0,20]
    declaration: VariableDeclaration[7,20] kind="let"
      declarations: VariableDeclarator[11,19]
        id: Identifier[11,15] name="from"
        init: Literal[18,19] value=1 raw="1"
  body[1]: ImportDeclaration[21,34]
    source: Literal[28,33] value="./a" raw="\"./a\""
```

## prints {"mode":"beautify"}: code

```
export let from = 1;
import "./a";
```

## prints {"mode":"minify"}: code

```
export let from=1;import"./a";
```

## prints {"mode":"copy"}: code

```
export let from = 1; import "./a";
```
