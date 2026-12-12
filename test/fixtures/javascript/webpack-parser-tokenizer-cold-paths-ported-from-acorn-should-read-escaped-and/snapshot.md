## tokenizes: tokens

```
var[0,3] name[4,10]="A" =[11,12] num[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,10] name="A"
      init: Literal[13,14] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var A = 1;
```

## prints {"mode":"minify"}: code

```
var A=1;
```

## prints {"mode":"copy"}: code

```
var \u0041 = 1
```
