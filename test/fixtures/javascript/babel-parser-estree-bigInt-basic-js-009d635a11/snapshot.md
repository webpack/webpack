## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,12]=1n ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,13] kind="const"
    declarations: VariableDeclarator[6,12]
      id: Identifier[6,7] name="a"
      init: Literal[10,12] value=1n raw="1n"
```

## prints {"mode":"beautify"}: code

```
const a = 1n;
```

## prints {"mode":"minify"}: code

```
const a=1n;
```

## prints {"mode":"copy"}: code

```
const a = 1n;

```
