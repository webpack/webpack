## tokenizes: tokens

```
const[0,5] comment[9,17|11,15|9,11]/* name[21,22] =[23,24] num[25,26] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: VariableDeclaration[0,26] kind="const"
    declarations: VariableDeclarator[21,26]
      id: Identifier[21,22] name="y"
      init: Literal[25,26] value=5 raw="5"
```

## prints {"mode":"beautify"}: code

```
const y = 5;
```

## prints {"mode":"minify"}: code

```
const y=5;
```

## prints {"mode":"copy"}: code

```
const    /* hi */    y = 5

```
