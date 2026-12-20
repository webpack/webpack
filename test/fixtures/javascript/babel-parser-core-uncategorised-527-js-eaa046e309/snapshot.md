## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="x"
      init: Literal[8,10] value=42 raw="42"
```

## prints {"mode":"beautify"}: code

```
let x = 42;
```

## prints {"mode":"minify"}: code

```
let x=42;
```

## prints {"mode":"copy"}: code

```
let x = 42
```
