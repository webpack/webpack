## tokenizes: tokens

```
name[0,3] name[4,11]="ab" =[12,13] num[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: VariableDeclaration[0,16] kind="let"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,11] name="ab"
      init: Literal[14,15] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
let ab = 1;
```

## prints {"mode":"minify"}: code

```
let ab=1;
```

## prints {"mode":"copy"}: code

```
let a\u0062 = 1;
```
