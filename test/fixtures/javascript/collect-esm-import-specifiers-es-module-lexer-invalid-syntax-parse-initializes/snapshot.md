## tokenizes: tokens

```
import[0,6] string[7,10|8,9]="a" ;[10,11] export[12,18] var[19,22] name[23,24] =[25,26] num[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: ImportDeclaration[0,11]
    source: Literal[7,10] value="a" raw="'a'"
  body[1]: ExportNamedDeclaration[12,28]
    declaration: VariableDeclaration[19,28] kind="var"
      declarations: VariableDeclarator[23,28]
        id: Identifier[23,24] name="p"
        init: Literal[27,28] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
import "a";
export var p = 5;
```

## prints {"mode":"minify"}: code

```
import"a";export var p=5;
```

## prints {"mode":"copy"}: code

```
import 'a'; export var p = 5
```
