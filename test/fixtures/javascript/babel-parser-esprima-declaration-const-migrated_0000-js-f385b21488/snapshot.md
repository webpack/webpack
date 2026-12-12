## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: VariableDeclaration[0,12] kind="const"
    declarations: VariableDeclarator[6,12]
      id: Identifier[6,7] name="x"
      init: Literal[10,12] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
const x = 42;
```

## prints {"mode":"minify"}: code

```
const x=42;
```

## prints {"mode":"copy"}: code

```
const x = 42

```
